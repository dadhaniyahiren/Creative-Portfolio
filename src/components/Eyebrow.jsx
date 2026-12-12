export default function Eyebrow({ label }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-dot" aria-hidden="true" />
      <span>{label}</span>
    </p>
  );
}
