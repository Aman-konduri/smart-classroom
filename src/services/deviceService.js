// TODO: replace with real API/JWT/MQTT call. Return acknowledged state for this room.
export function updateDevices(roomId, devices, patch) {
  if (!roomId) throw Error("Choose a room first.");
  return { ...devices, ...patch };
}
export function allDevices(devices, on) {
  return {
    lights: devices.lights.map(() => on),
    fans: devices.fans.map(() => on),
  };
}
