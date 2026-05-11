export default function Widget({ title, children }) {
  return (
    <section className="widget">
      <h3>{title}</h3>
      <div className="widgetBody">{children}</div>
    </section>
  );
}
