import {
  Users,
  UserCheck,
  Lightbulb,
  Fan,
  Thermometer,
  Zap,
  CalendarCheck,
  Wind,
  TrendingUp,
  Activity,
  Radio,
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";
import { useClassroom } from "../context/ClassroomContext";
import {
  activeCount,
  percent,
  aqiLabel,
  timeLabel,
  dateKey,
} from "../utils/formatters";
import { getAttendance, summarize } from "../services/attendanceService";
import StatCard from "../components/ui/StatCard";
import ChartCard, { chartTip, grid, axis } from "../components/ui/ChartCard";
import IceScene3D from "../components/ui/IceScene3D";
function Ring({ value }) {
  return (
    <div className="ring">
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="18" />
        <circle
          pathLength="100"
          cx="22"
          cy="22"
          r="18"
          strokeDasharray={Math.min(100, value) + " 100"}
        />
      </svg>
      {value}%
    </div>
  );
}
export default function Home() {
  const { room, current, sensor, devices, alerts } = useClassroom();
  const { people, temp, aqi, kwh, history, power } = sensor;
  const { total, present, absent, late } = summarize(
    getAttendance(room, dateKey(), room.subject),
  );
  const efficiency = percent(people, current.capacity);
  const quality = aqiLabel(aqi);
  const difference =
    present +
    late -
    getAttendance(
      room,
      dateKey(new Date(Date.now() - 86400000)),
      room.subject,
    ).filter((r) => r.status !== "Absent").length;
  return (
    <>
      <section className="hero glass">
        <div>
          <div className="flex gap-3 items-center mb-3">
            <span className="hud">Room // {current.name}</span>
            <span className="pill good">{people ? "Occupied" : "Vacant"}</span>
          </div>
          <h1>Classroom overview</h1>
          <p className="hud mt-4">
            <Radio size={17} /> Live sensor feed <b>//</b> {room.subject}
          </p>
        </div>
        <IceScene3D />
      </section>
      {alerts.length > 0 && (
        <p className="warn" role="status">
          {alerts.join(" · ")}
        </p>
      )}
      <section className="metrics">
        <StatCard
          icon={Users}
          title="Occupancy"
          value={people}
          unit={"/ " + current.capacity}
          extra={<Ring value={efficiency} />}
        >
          Room capacity
        </StatCard>
        <StatCard
          index={1}
          icon={UserCheck}
          title="Students present"
          tone="good"
          value={present + late}
          unit={"/ " + total}
        >
          <span className="good inline-flex items-center gap-1">
            <TrendingUp size={15} />
            {difference >= 0 ? "+" : ""}
            {difference} vs. yesterday
          </span>
        </StatCard>
        {["lights", "fans"].map((kind, i) => {
          const n = activeCount(devices[kind]);
          return (
            <StatCard
              index={i + 2}
              key={kind}
              icon={i ? Fan : Lightbulb}
              title={i ? "Fans" : "Lights"}
              tone={i ? "cyan" : "warn"}
              value={n}
              unit={"/ " + devices[kind].length}
              extra={
                <span className={"pill " + (n ? "good" : "")}>
                  {n ? "ON" : "OFF"}
                </span>
              }
            >
              <div className="segments">
                {devices[kind].map((on, j) => (
                  <i className={on ? "active" : ""} key={j} />
                ))}
              </div>
            </StatCard>
          );
        })}
        <StatCard
          index={4}
          icon={Thermometer}
          title="Temperature"
          value={temp.toFixed(1)}
          unit="°C"
        >
          <meter
            aria-label="Temperature in degrees Celsius"
            min="0"
            max="50"
            high={current.temperature}
            optimum="20"
            value={temp}
          />
        </StatCard>
        <StatCard
          index={5}
          icon={Zap}
          title="Energy today"
          tone="warn"
          value={kwh.toFixed(2)}
          unit="kWh"
        >
          {Math.round(power * 1000)} W right now
        </StatCard>
        <StatCard
          index={6}
          icon={CalendarCheck}
          title="Attendance"
          tone="good"
          value={percent(present, total) + "%"}
          unit="present"
        >
          {percent(absent, total)}% absent · {percent(late, total)}% late
        </StatCard>
        <StatCard
          index={7}
          icon={Wind}
          title="Air quality"
          value={aqi}
          unit="AQI"
          extra={
            <span
              className={
                "pill " +
                { Good: "good", Moderate: "warn", Poor: "bad" }[quality]
              }
            >
              {quality}
            </span>
          }
        >
          Limit · {current.airLimit} AQI
        </StatCard>
      </section>
      <div className="split">
        <ChartCard
          title="Live trends"
          subtitle="Last 60 minutes"
          description={
            "Current occupancy " + people + ", power " + power + " kW"
          }
          legend={
            <div className="keys">
              <span>Occupancy</span>
              <span>Power (kW)</span>
            </div>
          }
        >
          <AreaChart
            data={history}
            margin={{ top: 10, left: -24, right: -12, bottom: 5 }}
            accessibilityLayer
          >
            <defs>
              {["cyan", "purple"].map((c) => (
                <linearGradient key={c} id={c} x1="0" x2="0" y1="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={"var(--" + c + ")"}
                    stopOpacity=".32"
                  />
                  <stop
                    offset="100%"
                    stopColor={"var(--" + c + ")"}
                    stopOpacity="0"
                  />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid {...grid} />
            <XAxis {...axis} dataKey="time" minTickGap={32} />
            <YAxis {...axis} yAxisId="left" allowDecimals={false} />
            <YAxis {...axis} yAxisId="right" orientation="right" width={50} />
            {chartTip}
            <Area
              yAxisId="left"
              dataKey="people"
              name="Occupancy"
              type="monotone"
              stroke="var(--cyan)"
              strokeWidth={2}
              fill="url(#cyan)"
              isAnimationActive={false}
            />
            <Area
              yAxisId="right"
              dataKey="power"
              name="Power (kW)"
              type="monotone"
              stroke="var(--purple)"
              strokeWidth={2}
              fill="url(#purple)"
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartCard>
        <section className="glass panel">
          <h2>Recent activity</h2>
          <ul className="feed">
            {current.feed.slice(0, 5).map(({ text, at }, i) => (
              <li key={at + i}>
                <Activity />
                {text}
                <time>{timeLabel(at)}</time>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
