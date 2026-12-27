import { subjects } from "./classrooms.js";
import { dateKey } from "../utils/formatters.js";
const first =
  "Aarav Ananya Aditya Ishita Rohan Meera Arjun Sara Vihaan Kavya Rahul Sneha Kabir Aditi Kiran Zoya Dev Nisha Akash Priya Siddharth Anika Harsh Tanvi".split(
    " ",
  );
const last =
  "Sharma Reddy Nair Joshi Desai Patel Gupta Khan Rao Iyer Menon Singh Das Roy Kulkarni".split(
    " ",
  );
// A deterministic roster keeps filters and CSV downloads in sync across reloads.
export function roster(room, day, subject) {
  if (!day || day > dateKey()) return [];
  const offset = subjects.indexOf(subject);
  const seed = Number(day.replaceAll("-", "")) + offset * 11;
  const size = { cs301: 36, cs302: 44, iot: 30 }[room.id];
  const checked =
    day === dateKey() && room.subject === subject
      ? room.people
      : size - 2 - (seed % 6);
  return Array.from({ length: size }, (_, i) => {
    const position = (i * 7 + seed) % size;
    const status =
      position >= checked
        ? "Absent"
        : position < Math.floor(checked / 12)
          ? "Late"
          : "Present";
    const hour = 9 + 2 * offset;
    const minute = status === "Late" ? 12 + (i % 15) : i % 10;
    return {
      roll: room.id.toUpperCase() + "-" + String(i + 1).padStart(3, "0"),
      name:
        first[i % first.length] +
        " " +
        last[(i * 2 + Math.floor(i / first.length)) % last.length],
      status,
      time:
        status === "Absent"
          ? "—"
          : String(hour).padStart(2, "0") +
            ":" +
            String(minute).padStart(2, "0"),
      date: day,
    };
  });
}
