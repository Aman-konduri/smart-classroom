import { useState, useEffect, useRef } from "react";
import { Bell, LogOut, MapPin, Menu, PanelLeftOpen } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useClassroom } from "../../context/ClassroomContext";
import { ThemeButton } from "../../hooks/useTheme";
function Clock() {
  const [now, set] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => set(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time dateTime={now.toISOString()} className="clock hud">
      {now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })}{" "}
      <b>//</b> {now.toLocaleTimeString("en-GB")}
    </time>
  );
}
function Notifications() {
  const { alerts, profile, current } = useClassroom();
  const [open, set] = useState(false);
  const ref = useRef();
  const items = [
    ...(profile.alerts ? alerts : []),
    ...(profile.announcements ? current.notices.map((n) => n.title) : []),
  ];
  useEffect(() => {
    function outside(e) {
      if (!ref.current?.contains(e.target)) set(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return (
    <div
      className="relative"
      ref={ref}
      onBlur={(e) => {
        if (!ref.current.contains(e.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          ref.current.querySelector("button").focus();
        }
      }}
    >
      <button
        className="icon-btn"
        aria-expanded={open}
        aria-label="Notifications"
        onClick={() => set(!open)}
      >
        <Bell />
        {items.length > 0 && <i className="dot" />}
      </button>
      {open && (
        <section className="popover" tabIndex={0}>
          <h2>Notifications</h2>
          {items.length ? (
            items.map((v, i) => <p key={i}>{v}</p>)
          ) : (
            <p>No notifications</p>
          )}
        </section>
      )}
    </div>
  );
}
export default function TopBar({ expand, open, collapsed }) {
  const { logout } = useAuth(),
    { rooms, room, profile, select } = useClassroom();
  return (
    <header className="topbar">
      <button
        className="icon-btn mobile-menu"
        aria-label="Open navigation"
        onClick={open}
      >
        <Menu />
      </button>
      {collapsed && (
        <button
          className="icon-btn desktop-menu"
          aria-label="Expand navigation"
          onClick={expand}
        >
          <PanelLeftOpen />
        </button>
      )}
      <div className="room-picker">
        <MapPin />
        <select
          aria-label="Classroom"
          value={room.id}
          onChange={(e) => select(e.target.value)}
        >
          {Object.entries(rooms).map(([key, item]) => (
            <option key={key} value={key}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <Clock />
      <div className="top-actions">
        <Notifications />
        <ThemeButton />
        <div className="profile">
          <div className="avatar">
            {profile.name
              .replace(/^Dr\.\s*/i, "")
              .split(/\s+/)
              .slice(0, 2)
              .map((n) => n[0])
              .join("")
              .toUpperCase()}
          </div>
          <div>
            <strong>{profile.name}</strong>
            <small>Teacher</small>
          </div>
        </div>
        <button
          className="icon-btn"
          aria-label="Log out"
          title="Log out"
          onClick={logout}
        >
          <LogOut />
        </button>
      </div>
    </header>
  );
}
