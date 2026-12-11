export default function StatusPill({ children, tone }) {
  return <span className={`pill tone-${tone}`}>{children}</span>
}
