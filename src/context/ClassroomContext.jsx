import {
  useContext,
  createContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import * as service from "../services/classroomService";
import { updateDevices, allDevices } from "../services/deviceService";
import { useToast } from "../hooks/useToast";
import useLiveSensors from "../hooks/useLiveSensors";
const Context = createContext(null);
export const useClassroom = () => useContext(Context);
export function ClassroomProvider({ children }) {
  const [rooms, setRooms] = useState(service.loadClassrooms);
  const [id, setId] = useState(service.initialRoomId);
  const [profile, setProfile] = useState(service.loadProfile);
  const select = (value) => setId(service.selectRoom(value));
  const room = service.classroomList.find((r) => r.id === id);
  return (
    <RoomSession
      key={id}
      {...{ room, rooms, setRooms, profile, setProfile, select }}
    >
      {children}
    </RoomSession>
  );
}
function RoomSession({
  room,
  rooms,
  setRooms,
  profile,
  setProfile,
  select,
  children,
}) {
  const { id } = room;
  const current = rooms[id],
    { devices } = current;
  const sensor = useLiveSensors(room, devices);
  const toast = useToast();
  const save = useCallback(
    (patch, message, user) => {
      try {
        const feed = [{ text: message, at: Date.now() }, ...current.feed].slice(
          0,
          25,
        );
        const next = { ...rooms, [id]: { ...current, ...patch, feed } };
        service.saveRooms(next);
        if (user) setProfile(service.saveProfile(user));
        setRooms(next);
        toast(message);
        return true;
      } catch {
        toast("Could not save. Check browser storage and try again.", true);
        return false;
      }
    },
    [rooms, id, current, toast, setRooms, setProfile],
  );
  const changeDevices = useCallback(
    (patch, message) =>
      save({ devices: updateDevices(id, devices, patch) }, message),
    [id, devices, save],
  );
  // Keep the deadline stable across sensor samples and unrelated UI updates.
  const emptySince = useRef(null);
  useEffect(() => {
    if (
      !devices.auto ||
      sensor.people ||
      ![...devices.lights, ...devices.fans].some(Boolean)
    ) {
      emptySince.current = null;
      return;
    }
    emptySince.current ??= Date.now();
    const timer = setTimeout(
      () =>
        changeDevices(
          allDevices(devices, false),
          "Auto mode switched all devices off",
        ),
      Math.max(0, emptySince.current + current.delay * 60000 - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [sensor.people, devices, current.delay, changeDevices]);
  const alerts = [];
  if (sensor.temp > current.temperature)
    alerts.push("Temperature above " + current.temperature + " °C");
  if (sensor.aqi > current.airLimit)
    alerts.push("AQI above " + current.airLimit);
  if (sensor.people > current.capacity)
    alerts.push("Occupancy above " + current.capacity);
  return (
    <Context.Provider
      value={{
        room,
        current,
        rooms,
        profile,
        select,
        save,
        changeDevices,
        devices,
        sensor,
        alerts,
      }}
    >
      {children}
    </Context.Provider>
  );
}
