// Keep all persistence behind this small adapter. Keys are versioned for demo resets.
export const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem("polar.v1." + key)) ?? fallback;
  } catch {
    return fallback;
  }
};
export const write = (key, value) => {
  localStorage.setItem("polar.v1." + key, JSON.stringify(value));
  return value;
};
