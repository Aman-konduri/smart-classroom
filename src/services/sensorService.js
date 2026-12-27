import {
  initialSensors,
  sample,
  powerFor,
  energyData,
} from "../data/telemetry.js";
// TODO: replace with real API/JWT/MQTT call. Clean up the subscription when rooms change.
export const initialReading = initialSensors;
export const nextReading = sample;
export const powerUsage = powerFor;
export const energyReport = energyData;
export function subscribe(callback) {
  const timer = setInterval(callback, 4000);
  return () => clearInterval(timer);
}
