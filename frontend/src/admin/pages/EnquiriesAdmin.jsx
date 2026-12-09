import { useEffect, useMemo, useState } from 'react'
import {
  Inbox,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Trash2,
  Eye,
  CalendarDays,
  User,
} from 'lucide-react'
import toast from 'react-hot-toast'

import { api, getErrorMessage } from '../api'
import AdminModal from '../components/AdminModal'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import Field, { inputClass } from '../components/Field'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'read', label: 'Read' },
  { key: 'replied', label: 'Replied' },
]

const digitsOnly = (value = '') => String(value).replace(/\D/g, '').slice(-10)

const formatDateTime = (value) =>
  new Date(value).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

function EnquiriesAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')

  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({ status: 'new', note: '' })
  const [saving, setSaving] = useState(false)

  const [confirmItem, setConfirmItem] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const load = async () => {
    try {
      const { data } = await api.get('/admin/enquiries')
      setItems(Array.isArray(data) ? data : [])
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const counts = useMemo(
    () => ({
      all: items.length,
      new: items.filter((item) => item.status === 'new').length,
      read: items.filter((item) => item.status === 'read').length,
      replied: items.filter((item) => item.status === 'replied').length,
    }),
    [items],
  )

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()

    return items.filter((item) => {
      const matchesTab = tab === 'all' || item.status === tab
      const matchesSearch =
        !term ||
        [item.name, item.phone, item.email, item.service, item.message].some((value) =>
          String(value || '').toLowerCase().includes(term),
        )
      return matchesTab && matchesSearch
    })
  }, [items, search, tab])

  const openEnquiry = async (item) => {
    setSelected(item)
    setForm({ status: item.status === 'new' ? 'read' : item.status, note: item.note || '' })

    if (item.status === 'new') {
      try {
        const { data } = await api.patch(`/admin/enquiries/${item._id}`, { status: 'read' })
        setItems((current) =>
          current.map((row) => (row._id === item._id ? { ...row, status: data.status } : row)),
        )
      } catch {
        // Non-critical: the enquiry is still visible.
      }
    }
  }

  const handleSave = async () => {
    if (!selected) return
    setSaving(true)

    try {
      const { data } = await api.patch(`/admin/enquiries/${selected._id}`, form)
      setItems((current) =>
        current.map((row) => (row._id === selected._id ? { ...row, ...data } : row)),
      )
      toast.success('Enquiry updated.')
      setSelected(null)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!confirmItem) return
    setDeleting(true)

    try {
      await api.delete(`/admin/enquiries/${confirmItem._id}`)
      toast.success('Enquiry deleted.')
      setItems((current) => current.filter((item) => item._id !== confirmItem._id))
      setConfirmItem(null)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setDeleting(false)
    }
  }

  const phone = selected ? digitsOnly(selected.phone) : ''
  const replyText = selected
    ? `Hello ${selected.name}, thank you for contacting OM Ekdantay Electricals${
        selected.service ? ` regarding ${selected.service}` : ''
      }. Our team will get back to you shortly.`
    : ''

  return (
    <>
      <PageHeader
        title="Enquiries"
        description={`${counts.all} total · ${counts.new} new · ${counts.replied} replied.`}
      />

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5">
        <div className="flex flex-col gap-3 border-b border-navy/10 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  tab === item.key
                    ? 'bg-brand-orange text-white'
                    : 'bg-section text-navy/60 hover:text-brand-orange'
                }`}
              >
                {item.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    tab === item.key ? 'bg-white/20' : 'bg-white'
                  }`}
                >
                  {counts[item.key]}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, phone or message…"
              className={`${inputClass} pl-9`}
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-brand-orange" />
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title={items.length === 0 ? 'No enquiries yet' : 'No matching enquiries'}
            message={
              items.length === 0
                ? 'Messages submitted through the website contact form will appear here.'
                : 'Try a different search term or tab.'
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-section/60 text-left text-[11px] uppercase tracking-wide text-navy/45">
                <tr>
                  <th className="px-4 py-3 font-semibold">From</th>
                  <th className="hidden px-4 py-3 font-semibold md:table-cell">Requirement</th>
                  <th className="hidden px-4 py-3 font-semibold sm:table-cell">Date</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/5">
                {filtered.map((item) => (
                  <tr key={item._id} className="transition hover:bg-section/40">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-navy">{item.name}</p>
                      <p className="text-xs text-navy/50">
                        {item.phone}
                        {item.email ? ` · ${item.email}` : ''}
                      </p>
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell">
                      <p className="max-w-[260px] truncate text-navy/70">{item.message}</p>
                      {item.service && (
                        <p className="text-xs text-brand-orange">{item.service}</p>
                      )}
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-3 text-xs text-navy/50 sm:table-cell">
                      {formatDateTime(item.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => openEnquiry(item)}
                          className="rounded-lg p-2 text-navy/50 transition hover:bg-section hover:text-brand-orange"
                          aria-label={`View enquiry from ${item.name}`}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmItem(item)}
                          className="rounded-lg p-2 text-navy/50 transition hover:bg-red-50 hover:text-red-600"
                          aria-label={`Delete enquiry from ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminModal
        open={Boolean(selected)}
        title="Enquiry details"
        subtitle={selected ? formatDateTime(selected.createdAt) : ''}
        onClose={() => !saving && setSelected(null)}
        footer={
          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => setSelected(null)}
              disabled={saving}
              className="rounded-lg border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy/5 disabled:opacity-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange-dark disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Save changes
            </button>
          </div>
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-section p-4">
              <div>
                <p className="flex items-center gap-2 font-bold text-navy">
                  <User className="h-4 w-4 text-brand-orange" />
                  {selected.name}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-navy/60">
                  <Phone className="h-3.5 w-3.5 text-brand-orange" />
                  {selected.phone}
                </p>
                {selected.email && (
                  <p className="mt-1 flex items-center gap-2 text-sm text-navy/60">
                    <Mail className="h-3.5 w-3.5 text-brand-orange" />
                    {selected.email}
                  </p>
                )}
                {selected.service && (
                  <p className="mt-1 text-xs font-semibold text-brand-orange">{selected.service}</p>
                )}
                <p className="mt-1 flex items-center gap-2 text-xs text-navy/40">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatDateTime(selected.createdAt)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {phone && (
                  <a
                    href={`tel:+91${phone}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-navy/15 bg-white px-3 py-2 text-xs font-semibold text-navy transition hover:border-brand-orange hover:text-brand-orange"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </a>
                )}
                {phone && (
                  <a
                    href={`https://wa.me/91${phone}?text=${encodeURIComponent(replyText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                )}
                {selected.email && (
                  <a
                    href={`mailto:${selected.email}?subject=${encodeURIComponent(
                      'Re: Your enquiry - OM Ekdantay Electricals',
                    )}&body=${encodeURIComponent(replyText)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                )}
              </div>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-navy">Message</p>
              <p className="mt-1.5 whitespace-pre-wrap rounded-xl border border-navy/10 bg-white p-4 text-sm leading-relaxed text-navy/75">
                {selected.message}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Status">
                <select
                  value={form.status}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, status: event.target.value }))
                  }
                  className={inputClass}
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                </select>
              </Field>

              <div className="flex items-end">
                <div className="w-full rounded-lg bg-section px-3 py-2.5 text-xs text-navy/55">
                  Current status: <StatusBadge status={selected.status} />
                </div>
              </div>
            </div>

            <Field label="Internal note" htmlFor="enquiry-note" hint="Only visible to admins.">
              <textarea
                id="enquiry-note"
                rows="3"
                value={form.note}
                onChange={(event) =>
                  setForm((current) => ({ ...current, note: event.target.value }))
                }
                placeholder="e.g. Quotation sent on 8 Dec, follow up next week."
                className={inputClass}
              />
            </Field>
          </div>
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(confirmItem)}
        title="Delete enquiry?"
        message={`The enquiry from ${confirmItem?.name || 'this visitor'} will be permanently deleted.`}
        confirmLabel="Delete enquiry"
        loading={deleting}
        onClose={() => setConfirmItem(null)}
        onConfirm={handleDelete}
      />
    </>
  )
}

export default EnquiriesAdmin
