import { ADMIN_STATUS } from '../constants'

function StatusBadge({ status }) {
  const meta = ADMIN_STATUS[status] || ADMIN_STATUS.new
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${meta.className}`}
    >
      {meta.label}
    </span>
  )
}

export default StatusBadge
