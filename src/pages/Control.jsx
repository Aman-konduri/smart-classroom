import { Lightbulb, Fan, Power, Timer } from "lucide-react";
import { allDevices } from "../services/deviceService";
import { useClassroom } from "../context/ClassroomContext";
import { activeCount } from "../utils/formatters";
import DeviceToggle from "../components/ui/DeviceToggle";
export default function Control() {
  const { current, devices, changeDevices, sensor } = useClassroom();
  function master(on) {
    // TODO: connect to backend REST API or MQTT broker (e.g. ESP32 topic)
    changeDevices(
      allDevices(devices, on),
      "All devices switched " + (on ? "on" : "off"),
    );
  }
  function toggle(kind, index, on, label) {
    // TODO: connect to backend REST API or MQTT broker (e.g. ESP32 topic)
    changeDevices(
      { [kind]: devices[kind].map((v, i) => (i === index ? on : v)) },
      label + " switched " + (on ? "on" : "off"),
    );
  }
  function speed(e) {
    // TODO: connect to backend REST API or MQTT broker (e.g. ESP32 topic)
    changeDevices(
      { speed: Number(e.target.value) },
      "Fan speed set to " + e.target.value,
    );
  }
  function auto(on) {
    // TODO: connect to backend REST API or MQTT broker (e.g. ESP32 topic)
    changeDevices({ auto: on }, "Auto mode " + (on ? "enabled" : "disabled"));
  }
  return (
    <>
      <div className="page-title">
        <h1>Device control</h1>
        <div className="actions">
          <button className="secondary" onClick={() => master(false)}>
            <Power />
            All OFF
          </button>
          <button className="primary" onClick={() => master(true)}>
            <Power />
            All ON
          </button>
        </div>
      </div>
      <section className="glass panel row gap-5">
        <div>
          <h2 className="flex items-center gap-2">
            <Timer className="cyan" size={21} />
            Auto mode
          </h2>
          <p className="muted mt-2 text-sm">
            Turn off lights and fans{" "}
            {current.delay
              ? "after " + current.delay + " min of zero occupancy"
              : "as soon as the room is empty"}
            . Current occupancy is {sensor.people}.
          </p>
        </div>
        <DeviceToggle
          label="Auto mode"
          checked={devices.auto}
          onChange={auto}
        />
      </section>
      {["lights", "fans"].map((kind, i) => {
        const label = i ? "Fan" : "Light",
          Icon = i ? Fan : Lightbulb;
        return (
          <section key={kind} className="glass panel">
            <div className="row mb-5">
              <h2>{label}s</h2>
              <span className="hud">
                {activeCount(devices[kind])} / {devices[kind].length} on
              </span>
            </div>
            <div className="device-grid">
              {devices[kind].map((on, j) => {
                const name = label + " " + (j + 1);
                return (
                  <div key={name} className={"device " + (on ? "on" : "")}>
                    <Icon />
                    <span>{name}</span>
                    <DeviceToggle
                      label={name}
                      checked={on}
                      onChange={(value) => toggle(kind, j, value, name)}
                    />
                  </div>
                );
              })}
            </div>
            {i === 1 && (
              <div className="slider">
                <span>
                  <label htmlFor="speed">Fan speed</label>{" "}
                  <output htmlFor="speed">{devices.speed} / 5</output>
                </span>
                <div>
                  <input
                    type="range"
                    id="speed"
                    min="1"
                    max="5"
                    step="1"
                    value={devices.speed}
                    onChange={speed}
                  />
                  <div aria-hidden="true" className="row hud">
                    {[1, 2, 3, 4, 5].map((v) => (
                      <span key={v}>{v}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
