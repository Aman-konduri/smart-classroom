import { useState, useEffect } from "react";
import { Save, RotateCcw } from "lucide-react";
import { useClassroom } from "../context/ClassroomContext";
import { validateSettings, ranges } from "../utils/validators";
import { useTheme } from "../hooks/useTheme";
import { useToast } from "../hooks/useToast";
import DeviceToggle from "../components/ui/DeviceToggle";
export default function Settings() {
  const { current, profile, save, rooms, room } = useClassroom();
  const { theme, setTheme } = useTheme();
  const toast = useToast();
  function values() {
    const { name, capacity, temperature, airLimit, delay } = current;
    return {
      ...profile,
      teacher: profile.name,
      name,
      capacity,
      temperature,
      airLimit,
      delay,
      light: theme === "light",
    };
  }
  const [draft, set] = useState(values),
    [errors, report] = useState({});
  useEffect(() => set((d) => ({ ...d, light: theme === "light" })), [theme]);
  const change = (key, value) => {
    set({ ...draft, [key]: value });
    report({ ...errors, [key]: null });
  };
  function field(key, label) {
    const limits = ranges[key];
    return (
      <label>
        {label}
        <input
          type={limits ? "number" : key === "email" ? "email" : "text"}
          value={draft[key]}
          required
          min={limits?.[0]}
          max={limits?.[1]}
          maxLength={key === "name" ? 22 : 70}
          aria-invalid={!!errors[key]}
          onChange={(e) => change(key, e.target.value)}
        />
        <span role="alert">{errors[key]}</span>
      </label>
    );
  }
  function submit(e) {
    e.preventDefault();
    const errors = validateSettings(draft);
    if (
      Object.entries(rooms).some(
        ([id, r]) =>
          id !== room.id &&
          r.name.toLowerCase() === draft.name.trim().toLowerCase(),
      )
    )
      errors.name = "Choose a unique classroom name.";
    report(errors);
    if (Object.keys(errors).length)
      return toast("Check the highlighted settings.", true);
    const { teacher, email, department, alerts, announcements, name, light } =
      draft;
    const limits = Object.fromEntries(
      Object.keys(ranges).map((k) => [k, Number(draft[k])]),
    );
    if (
      save({ name: name.trim(), ...limits }, "Settings saved", {
        name: teacher.trim(),
        email: email.trim(),
        department: department.trim(),
        alerts,
        announcements,
      })
    )
      setTheme(light ? "light" : "dark");
  }
  return (
    <form className="page" onSubmit={submit} noValidate>
      <div className="page-title">
        <h1>Settings</h1>
      </div>
      <section className="glass panel">
        <h2>Automation thresholds</h2>
        <div className="form-grid mt-5">
          {field("temperature", "Temperature limit (°C)")}
          {field("airLimit", "Air quality limit (AQI)")}
          {field("capacity", "Max classroom occupancy")}
          {field("delay", "Auto-off delay (minutes)")}
        </div>
      </section>
      <section className="glass panel">
        <h2>Classroom & teacher profile</h2>
        <div className="form-grid mt-5">
          {field("name", "Classroom name")}
          {field("teacher", "Teacher name")}
          {field("email", "Contact email")}
          {field("department", "Department")}
        </div>
      </section>
      <section className="glass panel">
        <h2>Preferences</h2>
        {[
          ["alerts", "Sensor alerts"],
          ["announcements", "Notice notifications"],
          ["light", "Light theme"],
        ].map(([key, title]) => (
          <div key={key} className="row mt-5">
            {title}
            <DeviceToggle
              label={title}
              checked={draft[key]}
              onChange={(value) => change(key, value)}
            />
          </div>
        ))}
      </section>
      <div className="actions">
        <button
          type="button"
          className="secondary"
          onClick={() => {
            set(values());
            report({});
            toast("Restored saved settings");
          }}
        >
          <RotateCcw />
          Reset
        </button>
        <button className="primary">
          <Save />
          Save changes
        </button>
      </div>
    </form>
  );
}
