import { useState } from "react";
import { BarChart, Bar, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Users,
  UserCheck,
  UserMinus,
  Clock3,
  Download,
  Search,
} from "lucide-react";
import {
  courseList,
  getAttendance,
  summarize,
} from "../services/attendanceService";
import { useClassroom } from "../context/ClassroomContext";
import { dateKey, dateLabel, percent } from "../utils/formatters";
import { downloadCSV } from "../utils/csv";
import ChartCard, { grid, axis, chartTip } from "../components/ui/ChartCard";
import StatCard from "../components/ui/StatCard";
import DataTable from "../components/ui/DataTable";
const columns = {
  roll: "Roll No",
  name: "Student Name",
  status: "Status",
  time: "Time In",
  date: "Date",
};
const tones = { Present: "good", Absent: "bad", Late: "warn" };
export default function Attendance() {
  const { room } = useClassroom();
  const [day, setDay] = useState(dateKey),
    [course, setCourse] = useState(room.subject);
  const [status, filter] = useState(""),
    [query, search] = useState("");
  const [sort, order] = useState({ key: "roll", asc: true });
  const data = getAttendance(room, day, course);
  const counts = summarize(data);
  const rows = data
    .filter(
      (r) =>
        (!status || r.status === status) &&
        (r.roll + " " + r.name)
          .toLowerCase()
          .includes(query.toLowerCase().trim()),
    )
    .sort(
      (a, b) => a[sort.key].localeCompare(b[sort.key]) * (sort.asc ? 1 : -1),
    );
  const history = day
    ? Array.from({ length: 7 }, (_, i) => {
        const date = new Date(day + "T12:00:00");
        date.setDate(date.getDate() - 6 + i);
        const { total, present, late } = summarize(
          getAttendance(room, dateKey(date), course),
        );
        return {
          label: date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
          }),
          rate: percent(present + late, total),
        };
      })
    : [];
  return (
    <>
      <div className="page-title">
        <h1>Attendance</h1>
        <button
          className="primary"
          disabled={!rows.length}
          onClick={() => downloadCSV(room.id + "-" + day, columns, rows)}
        >
          <Download />
          Export CSV
        </button>
      </div>
      <section className="metrics">
        {["Total", "Present", "Absent", "Late"].map((key, i) => {
          const count = counts[key.toLowerCase()];
          return (
            <StatCard
              key={key}
              index={i}
              title={key}
              icon={[Users, UserCheck, UserMinus, Clock3][i]}
              tone={tones[key]}
              value={i ? percent(count, counts.total) + "%" : count}
              unit={i ? "· " + count : "students"}
            />
          );
        })}
      </section>
      <ChartCard
        title="Attendance rate"
        subtitle="Seven days ending on the selected date, including late arrivals"
        height={155}
        description={history
          .map((d) => d.label + " " + d.rate + "%")
          .join(", ")}
      >
        <BarChart
          data={history}
          margin={{ left: -12, bottom: 6 }}
          accessibilityLayer
        >
          <CartesianGrid {...grid} />
          <XAxis {...axis} dataKey="label" />
          <YAxis {...axis} domain={[0, 100]} unit="%" ticks={[0, 50, 100]} />
          {chartTip}
          <Bar
            name="Checked in"
            dataKey="rate"
            unit="%"
            radius={[5, 5, 0, 0]}
            maxBarSize={42}
            fill="var(--cyan)"
            isAnimationActive={false}
          />
        </BarChart>
      </ChartCard>
      <section className="glass records">
        <div className="filters">
          <div className="input-icon">
            <Search />
            <input
              type="search"
              aria-label="Search students"
              placeholder="Search name or roll no."
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </div>
          <input
            type="date"
            aria-label="Attendance date"
            value={day}
            max={dateKey()}
            onChange={(e) => setDay(e.target.value)}
          />
          <select
            aria-label="Subject"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            {courseList.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <select
            aria-label="Status"
            value={status}
            onChange={(e) => filter(e.target.value)}
          >
            <option value="">All statuses</option>
            {Object.keys(tones).map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
        <DataTable
          {...{ columns, rows, sort }}
          onSort={order}
          format={{
            status: (v) => <span className={"pill " + tones[v]}>{v}</span>,
            date: dateLabel,
          }}
        />
        <p className="muted text-sm p-4" aria-live="polite">
          {rows.length} of {data.length} records
        </p>
      </section>
    </>
  );
}
