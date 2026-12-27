import { subjects } from "../data/classrooms.js";
import { roster } from "../data/attendance.js";
// TODO: replace with real API/JWT/MQTT call scoped to the selected subject and date.
export const getAttendance = roster;
export const courseList = subjects;
export function summarize(rows) {
  const total = rows.length;
  const count = (status) => rows.filter((r) => r.status === status).length;
  return {
    total,
    present: count("Present"),
    late: count("Late"),
    absent: count("Absent"),
  };
}
