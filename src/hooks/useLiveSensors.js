import { useState, useEffect } from "react";
import {
  initialReading,
  subscribe,
  nextReading,
  powerUsage,
} from "../services/sensorService";
export default function useLiveSensors(room, devices) {
  const [reading, set] = useState(() => initialReading(room, devices));
  useEffect(() => {
    set((prev) => ({ ...prev, power: powerUsage(devices) }));
    return subscribe(() => set((prev) => nextReading(prev, room, devices)));
  }, [room, devices]);
  return reading;
}
