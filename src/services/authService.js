import { teacher } from "../data/classrooms.js";
import { read, write } from "./storage.js";
// TODO: replace with real API/JWT/MQTT call. Never ship a demo password in a real deployment.
export const demoCredentials = () => ({
  email: teacher.email,
  password: teacher.password,
});
export const isTeacher = (user) =>
  user?.role === "teacher" &&
  user.id === teacher.id &&
  user.email === teacher.email;
export function session() {
  const user = read("session", null);
  return isTeacher(user) ? user : null;
}
export async function signIn(email, password) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  if (
    email.trim().toLowerCase() !== teacher.email ||
    password !== teacher.password ||
    teacher.role !== "teacher"
  )
    throw Error("Invalid teacher email or password.");
  const { id, role } = teacher;
  return write("session", { id, role, email: teacher.email });
}
export const signOut = () => localStorage.removeItem("polar.v1.session");
