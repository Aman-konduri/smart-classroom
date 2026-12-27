import { ResponsiveContainer, Tooltip } from "recharts";
export const axis = {
  axisLine: false,
  tickLine: false,
  tick: { fill: "var(--muted)", fontSize: 12 },
  tickMargin: 9,
};
export const grid = {
  vertical: false,
  stroke: "var(--border)",
  strokeDasharray: "4 4",
};
export const chartTip = (
  <Tooltip
    cursor={{ fill: "var(--wash)", stroke: "var(--border)" }}
    contentStyle={{
      background: "var(--popup)",
      border: "1px solid var(--border)",
      borderRadius: 10,
      fontSize: 14,
    }}
  />
);
export default function ChartCard({
  title,
  subtitle,
  children,
  legend,
  height = 230,
  description,
}) {
  return (
    <section className="glass panel min-w-0">
      <div className="row flex-wrap gap-3 mb-5">
        <div>
          <h2>{title}</h2>
          {subtitle && <p className="muted text-sm mt-1">{subtitle}</p>}
        </div>
        {legend}
      </div>
      <div role="img" aria-label={description || title} style={{ height }}>
        <ResponsiveContainer width="100%" height="100%" minWidth={1}>
          {children}
        </ResponsiveContainer>
      </div>
    </section>
  );
}
