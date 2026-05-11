export default function Thumb({ color, label }) {
  return <div className={`thumb img-${color || 'gray'}`}>{label}</div>;
}
