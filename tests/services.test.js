import { test } from "node:test";
import assert from "node:assert/strict";
import { teacher, rooms, initialRoom } from "../src/data/classrooms.js";
import { getAttendance, summarize } from "../src/services/attendanceService.js";
import {
  signIn,
  signOut,
  isTeacher,
  session,
} from "../src/services/authService.js";
import { updateDevices, allDevices } from "../src/services/deviceService.js";
import {
  initialReading,
  nextReading,
  energyReport,
} from "../src/services/sensorService.js";
import { upsert, removeNotice } from "../src/services/noticeService.js";
import { dateKey, activeCount } from "../src/utils/formatters.js";
import { csvText } from "../src/utils/csv.js";
import { validateNotice, validateSettings } from "../src/utils/validators.js";
test("role checks, failed login, session restore and logout", async () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => store.get(k),
    setItem: (k, v) => store.set(k, v),
    removeItem: (k) => store.delete(k),
  };
  assert.equal(isTeacher({ ...teacher, role: "student" }), false);
  await assert.rejects(signIn("student@college.edu", teacher.password));
  await signIn(teacher.email, teacher.password);
  assert.equal(session().role, "teacher");
  assert.ok(!("password" in session()));
  signOut();
  assert.equal(session(), null);
});
test("room rosters reconcile with initial student count", () => {
  for (const r of rooms) {
    const data = getAttendance(r, dateKey(), r.subject);
    const s = summarize(data);
    assert.equal(s.present + s.late, r.people);
    assert.equal(s.present + s.absent + s.late, s.total);
    assert.equal(new Set(data.map((r) => r.roll)).size, s.total);
  }
});
test("safe CSV quotes and line breaks", () => {
  assert.equal(
    csvText({ a: "Name", b: "Status" }, [{ a: 'T, "A"', b: "Present" }]),
    '"Name","Status"\r\n"T, ""A""","Present"',
  );
  assert.ok(csvText({ a: "a" }, [{ a: "=2+3" }]).includes("'=2+3"));
});
test("master controls leave speed, auto and original data untouched", () => {
  const room = rooms[0],
    { devices } = initialRoom(room);
  const off = updateDevices(room.id, devices, allDevices(devices, false));
  assert.equal(activeCount(devices.lights), 6);
  assert.equal(activeCount(off.lights) + activeCount(off.fans), 0);
  assert.equal(off.speed, devices.speed);
  assert.equal(off.auto, devices.auto);
  const reading = initialReading(room, devices);
  const updated = nextReading(reading, room, off);
  assert.ok(updated.power < reading.power);
  assert.equal(updated.history.length, 61);
  for (const period of ["Day", "Week", "Month"]) {
    const result = energyReport(room, period, reading.kwh);
    assert.equal(result.hourly.length, 24);
    assert.equal(
      result.split.reduce((a, v) => a + v.value, 0),
      100,
    );
    assert.ok(result.total > 0);
  }
});
test("create, pin, update and delete notices", () => {
  const entry = { title: "Test", message: "Hello", date: dateKey() };
  const list = upsert([], entry);
  const changed = upsert(list, { ...list[0], pinned: true, title: "Pinned" });
  assert.equal(changed.length, 1);
  assert.equal(changed[0].pinned, true);
  assert.deepEqual(removeNotice(changed, list[0].id), []);
  assert.ok(validateNotice({ ...entry, title: " " }).title);
});
test("reject invalid limits and emails while allowing immediate auto-off", () => {
  const draft = {
    ...initialRoom(rooms[0]),
    teacher: "Dr Rao",
    department: "CSE",
    email: teacher.email,
    delay: 0,
  };
  assert.deepEqual(validateSettings(draft), {});
  const errors = validateSettings({
    ...draft,
    email: "bad",
    capacity: 0,
    delay: 0.1,
    airLimit: 501,
  });
  assert.deepEqual(Object.keys(errors).sort(), [
    "airLimit",
    "capacity",
    "delay",
    "email",
  ]);
});
