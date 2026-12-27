import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck,
  ChartNoAxesCombined,
  Megaphone,
  SlidersHorizontal,
  Settings,
  PanelLeftClose,
  X,
  Radio,
} from "lucide-react";
import Brand from "./Brand";
export const routes = [
  ["/", "Overview", LayoutDashboard],
  ["/attendance", "Attendance", CalendarCheck],
  ["/energy", "Energy", ChartNoAxesCombined],
  ["/notices", "Notices", Megaphone],
  ["/control", "Control", SlidersHorizontal],
  ["/settings", "Settings", Settings],
];
export default function Sidebar({ collapse, close, mobile = false }) {
  return (
    <aside className="sidebar">
      <div className="row">
        <Brand />
        <button
          className="icon-btn"
          aria-label={mobile ? "Close navigation" : "Collapse navigation"}
          onClick={mobile ? close : collapse}
        >
          {mobile ? <X /> : <PanelLeftClose />}
        </button>
      </div>
      <nav aria-label="Dashboard">
        {routes.map(([url, label, Icon]) => (
          <NavLink
            key={url}
            to={url}
            end
            title={label}
            aria-label={label}
            onClick={close}
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <Radio className="good" />
        <span className="hud">Demo sensors</span>
      </div>
    </aside>
  );
}
