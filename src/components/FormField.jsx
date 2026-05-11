export default function FormField({ label, placeholder, type = 'text' }) {
  return (
    <label className="formField">
      <span>{label}</span>
      <input type={type} placeholder={placeholder} />
    </label>
  );
}
