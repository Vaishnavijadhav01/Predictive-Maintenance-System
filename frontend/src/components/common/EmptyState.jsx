export default function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="empty card">
      {Icon && <Icon size={22} />}
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  )
}
