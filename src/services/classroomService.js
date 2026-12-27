import { rooms, profile, initialRoom } from "../data/classrooms.js";
import { read, write } from "./storage.js";
// TODO: replace with real API/JWT/MQTT call for teacher profile, assigned rooms and preferences.
export const classroomList = rooms;
export const loadClassrooms = () =>
  read("rooms", Object.fromEntries(rooms.map((r) => [r.id, initialRoom(r)])));
export const loadProfile = () => read("profile", profile);
export const saveProfile = (user) => write("profile", user);
export const saveRooms = (rooms) => write("rooms", rooms);
export const initialRoomId = () =>
  rooms.find((r) => r.id === read("active", null))?.id || rooms[0].id;
export const selectRoom = (id) => write("active", id);
export const loadTheme = () =>
  read("theme", "dark") === "light" ? "light" : "dark";
export const saveTheme = (theme) => write("theme", theme);
