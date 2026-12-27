import { activeCount, timeLabel } from "../utils/formatters.js";
export const powerFor = (d) =>
  +(
    0.12 +
    activeCount(d.lights) * 0.04 +
    activeCount(d.fans) * d.speed * 0.016
  ).toFixed(3);
export function initialSensors(room, d) {
  const power = powerFor(d);
  const history = Array.from({ length: 61 }, (_, i) => ({
    time: timeLabel(Date.now() - (60 - i) * 60000),
    people: room.people
      ? Math.round(
          room.people * Math.min(1, 0.32 + i / 40) + Math.sin(i / 4) * 2,
        )
      : 0,
    power: +(power * (0.7 + 0.22 * Math.sin(i / 5) + i / 240)).toFixed(2),
  }));
  return { ...room, power, history, at: Date.now() };
}
export function sample(prev, room, d) {
  const jitter = () => Math.random() * 2 - 1;
  const power = +(powerFor(d) + jitter() * 0.015).toFixed(3);
  const people = room.people ? room.people + Math.round(jitter() * 1.4) : 0;
  const now = Date.now();
  const point = { time: timeLabel(now), people, power };
  const history =
    prev.history.at(-1).time === point.time
      ? [...prev.history.slice(0, -1), point]
      : [...prev.history.slice(-60), point];
  return {
    at: now,
    people,
    history,
    power,
    temp: +(room.temp + jitter() * 0.5).toFixed(1),
    aqi: room.aqi + Math.round(jitter() * 3),
    kwh: prev.kwh + (power * (now - prev.at)) / 3600000,
  };
}
export function energyData(room, period, today) {
  const scale = today / 18.4;
  const hourly = [
    0.15, 0.12, 0.15, 0.09, 0.13, 0.14, 0.24, 0.6, 1.4, 2.05, 1.87, 1.68, 1.13,
    0.74, 1.92, 1.83, 1.37, 0.7, 0.42, 0.3, 0.22, 0.18, 0.13, 0.11,
  ];
  const days = [16.1, 18.6, 21.3, 17.2, 22.4, 10.5, 18.4];
  const totals = period === "Month" ? [124, 105, 121, 113] : days;
  const comparison = totals.map((v, i) => ({
    label:
      period === "Month"
        ? "W" + (i + 1)
        : new Date(Date.now() - (6 - i) * 86400000).toLocaleDateString(
            "en-GB",
            { weekday: "short" },
          ),
    usage: +(v * scale).toFixed(1),
    prior: +(v * scale * (1.17 - 0.13 * Math.sin(i))).toFixed(1),
  }));
  const total =
    period === "Day" ? today : comparison.reduce((a, v) => a + v.usage, 0);
  const lastWeek = comparison.at(-1).prior;
  const baseline =
    period === "Day"
      ? lastWeek
      : comparison.reduce((sum, point) => sum + point.prior, 0);
  // On the day view, align bars with the selected day and the same weekday last week.
  const bars =
    period === "Day"
      ? comparison.slice(-1).map((point) => ({ ...point, label: "Today" }))
      : comparison;
  const fractions =
    period === "Day"
      ? [0.41, 0.35, 0.24]
      : period === "Week"
        ? [0.38, 0.4, 0.22]
        : [0.35, 0.39, 0.26];
  return {
    total,
    cost: total * 8.5,
    savings: 100 * (1 - total / baseline),
    comparison: bars,
    hourly: hourly.map((v, i) => ({
      label: String(i).padStart(2, "0") + ":00",
      power: +(
        v *
        scale *
        (period === "Day" ? 1 : period === "Week" ? 0.94 : 0.87)
      ).toFixed(2),
    })),
    split: ["Lights", "Fans", "Projector / other"].map((name, i) => ({
      name,
      value: Math.round(fractions[i] * 100),
    })),
  };
}
