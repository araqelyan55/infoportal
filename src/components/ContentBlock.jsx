export default function ContentBlock({ title, action, onAction, children }) {
  return (
    <section className="block">
      <div className="blockTitle">
        <h2>{title}</h2>
        {action && <button onClick={onAction}>{action}</button>}
      </div>
      <div className="blockBody">{children}</div>
    </section>
  );
}
