export const dateKey = (d = new Date()) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
export const dateLabel = (key) =>
  new Date(key + "T12:00:00").toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
export const timeLabel = (ms) =>
  new Date(ms).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
export const activeCount = (list) => list.filter(Boolean).length;
export const aqiLabel = (n) =>
  n <= 50 ? "Good" : n <= 100 ? "Moderate" : "Poor";
export const percent = (n, total) =>
  total ? Math.round((n / total) * 100) : 0;
export const asset = (name) => import.meta.env.BASE_URL + name;
