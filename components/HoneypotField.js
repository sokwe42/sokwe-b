// Invisible to real users; bots that auto-fill every field trip it.
// Paired with the "website" honeypot check in lib/validation.ts.
const hiddenStyle = {
  position: "absolute",
  left: "-9999px",
  width: "1px",
  height: "1px",
  opacity: 0,
  pointerEvents: "none",
};

export default function HoneypotField({ value, onChange }) {
  return (
    <input
      type="text"
      name="website"
      value={value}
      onChange={onChange}
      style={hiddenStyle}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
    />
  );
}
