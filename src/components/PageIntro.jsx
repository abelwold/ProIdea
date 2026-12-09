export default function PageIntro({ label, title, description, children }) {
  return (
    <header className="page-intro shell">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      {description && <p className="lede">{description}</p>}
      {children}
    </header>
  );
}
