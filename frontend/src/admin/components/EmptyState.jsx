import { Inbox } from 'lucide-react'

function EmptyState({ icon: Icon = Inbox, title = 'Nothing here yet', message, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-section text-brand-orange">
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="mt-4 font-bold text-navy">{title}</h3>
      {message && <p className="mt-1 max-w-sm text-sm text-navy/55">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export default EmptyState
