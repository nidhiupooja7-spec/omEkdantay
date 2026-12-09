export const inputClass =
  'w-full rounded-lg border border-navy/15 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-navy/35 transition focus:border-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange/20 disabled:bg-navy/5 disabled:text-navy/50'

export const labelClass = 'block text-[13px] font-semibold text-navy'

export default function Field({ label, htmlFor, hint, required, children, className = '' }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={htmlFor} className={labelClass}>
          {label}
          {required && <span className="ml-0.5 text-brand-orange">*</span>}
        </label>
      )}
      <div className={label ? 'mt-1.5' : ''}>{children}</div>
      {hint && <p className="mt-1 text-xs text-navy/45">{hint}</p>}
    </div>
  )
}
