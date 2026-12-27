export default function DeviceToggle({ label, checked, onChange }) {
  return (
    <button
      type="button"
      className="switch"
      aria-label={label}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      <span />
    </button>
  );
}
