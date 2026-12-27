import { useState } from "react";
import { Zap, IndianRupee, TrendingDown } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { useClassroom } from "../context/ClassroomContext";
import { energyReport } from "../services/sensorService";
import StatCard from "../components/ui/StatCard";
import ChartCard, { axis, grid, chartTip } from "../components/ui/ChartCard";
export default function Energy() {
  const { room, sensor } = useClassroom();
  const [period, set] = useState("Day");
  const { total, cost, savings, comparison, hourly, split } = energyReport(
    room,
    period,
    sensor.kwh,
  );
  const colors = ["var(--cyan)", "var(--purple)", "var(--good)"];
  return (
    <>
      <div className="page-title">
        <h1>Energy analytics</h1>
        <div className="segmented">
          {["Day", "Week", "Month"].map((label) => (
            <button
              key={label}
              aria-pressed={period === label}
              onClick={() => set(label)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="metrics three">
        <StatCard
          title="Consumption"
          icon={Zap}
          value={total.toFixed(1)}
          unit="kWh"
        />
        <StatCard
          index={1}
          title="Estimated cost"
          icon={IndianRupee}
          tone="warn"
          value={
            "₹" + cost.toLocaleString("en-IN", { maximumFractionDigits: 2 })
          }
          unit="@ ₹8.50/kWh"
        />
        <StatCard
          index={2}
          title={
            period === "Month"
              ? "Savings vs. prior 4 weeks"
              : "Savings vs. last week"
          }
          icon={TrendingDown}
          tone="good"
          value={savings.toFixed(1) + "%"}
          unit={
            period === "Day"
              ? "today"
              : period === "Week"
                ? "7 days"
                : "28 days"
          }
        />
      </div>
      <ChartCard
        title="Hourly power"
        subtitle={
          period === "Day"
            ? "Today · modelled load in kW"
            : period + " · hourly average in kW"
        }
        description={
          "Peak load " + Math.max(...hourly.map((d) => d.power)) + " kW"
        }
      >
        <LineChart
          data={hourly}
          margin={{ left: -21, right: 12, bottom: 6, top: 10 }}
          accessibilityLayer
        >
          <CartesianGrid {...grid} />
          <XAxis {...axis} dataKey="label" minTickGap={25} />
          <YAxis {...axis} />
          {chartTip}
          <Line
            dataKey="power"
            name="Power"
            unit=" kW"
            type="monotone"
            stroke="var(--cyan)"
            strokeWidth={2.6}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ChartCard>
      <div className="split">
        <ChartCard
          title={
            period === "Month"
              ? "Weekly comparison"
              : period === "Day"
                ? "Today vs. last week"
                : "Daily comparison"
          }
          subtitle="Energy usage in kWh"
          legend={
            <div className="keys">
              <span>Current</span>
              <span>Previous</span>
            </div>
          }
        >
          <BarChart
            data={comparison}
            margin={{ left: -20, bottom: 6, top: 5 }}
            accessibilityLayer
          >
            <CartesianGrid {...grid} />
            <XAxis dataKey="label" {...axis} />
            <YAxis {...axis} />
            {chartTip}
            {["usage", "prior"].map((key, i) => (
              <Bar
                key={key}
                dataKey={key}
                name={i ? "Previous" : "Current"}
                unit=" kWh"
                radius={[4, 4, 0, 0]}
                fill={colors[i]}
                maxBarSize={26}
                isAnimationActive={false}
              />
            ))}
          </BarChart>
        </ChartCard>
        <section className="glass panel">
          <h2>Device breakdown</h2>
          <div className="donut">
            <PieChart width={156} height={156}>
              <Pie
                data={split}
                dataKey="value"
                innerRadius={54}
                outerRadius={74}
                stroke="none"
                paddingAngle={3}
                isAnimationActive={false}
              >
                {split.map((s, i) => (
                  <Cell key={s.name} fill={colors[i]} />
                ))}
              </Pie>
            </PieChart>
            <strong>
              {total.toFixed(1)}
              <small>kWh</small>
            </strong>
          </div>
          {split.map((s, i) => (
            <p className="row text-sm mt-2" key={s.name}>
              <span>
                <b style={{ background: colors[i] }} className="swatch" />
                {s.name}
              </span>
              {s.value}%
            </p>
          ))}
        </section>
      </div>
    </>
  );
}
