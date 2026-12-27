import { dateKey } from "../utils/formatters.js";
export const teacher = {
  email: "teacher@college.edu",
  password: "demo1234",
  role: "teacher",
  id: "T01",
};
export const profile = {
  name: "Dr. Neha Rao",
  email: teacher.email,
  department: "Computer Science",
  alerts: true,
  announcements: true,
};
export const rooms = [
  {
    id: "cs301",
    name: "CS-301",
    capacity: 60,
    subject: "Data Structures",
    people: 32,
    temp: 23.6,
    aqi: 36,
    kwh: 18.4,
    lights: 6,
    fans: 4,
  },
  {
    id: "cs302",
    name: "CS-302",
    capacity: 48,
    subject: "Computer Networks",
    people: 39,
    temp: 26.4,
    aqi: 64,
    kwh: 21.6,
    lights: 8,
    fans: 5,
  },
  {
    id: "iot",
    name: "IoT Lab",
    capacity: 36,
    subject: "Embedded Systems",
    people: 0,
    temp: 22.3,
    aqi: 28,
    kwh: 8.7,
    lights: 0,
    fans: 0,
  },
];
export const subjects = rooms.map((r) => r.subject);
export function initialRoom(r) {
  const now = Date.now();
  return {
    name: r.name,
    capacity: r.capacity,
    temperature: 28,
    airLimit: 100,
    delay: 5,
    devices: {
      lights: Array.from({ length: 8 }, (_, i) => i < r.lights),
      fans: Array.from({ length: 6 }, (_, i) => i < r.fans),
      speed: 3,
      auto: true,
    },
    feed: [
      "Attendance synced",
      "Zone B lighting adjusted",
      "Sensor gateway connected",
      "Device check completed",
    ].map((text, i) => ({ text, at: now - [2, 8, 14, 28][i] * 60000 })),
    notices: [
      [
        "Lab submission deadline",
        "Upload your source code and lab report to the course portal by Friday at 5 pm. Include your roll number in the filename.",
        "Important",
        true,
      ],
      [
        "Class representative meeting",
        "Class representatives will meet in the seminar hall after the last lecture today.",
        "Normal",
        false,
      ],
      [
        "Practical exam schedule",
        "Check the revised batch list on the department board before your next practical exam.",
        "Urgent",
        false,
      ],
      [
        "Peer study session",
        "Bring your notes and two questions for our group revision session next week.",
        "Normal",
        false,
      ],
    ].map(([title, message, priority, pinned], i) => ({
      id: String(i),
      title,
      message,
      priority,
      pinned,
      date: dateKey(new Date(now - i * 86400000)),
    })),
  };
}
