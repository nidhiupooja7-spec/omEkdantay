import { useEffect, useMemo, useState } from 'react'
import { ImageIcon, Loader2, Pencil, Plus, Search, Trash2, Wrench } from 'lucide-react'
import toast from 'react-hot-toast'

import { api, getErrorMessage } from '../api'
import { ICON_NAMES, getIcon } from '../../data/icons'
import { resolveImage } from '../../services/api'
import AdminModal from '../components/AdminModal'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import Field, { inputClass } from '../components/Field'
import ImagePicker from '../components/ImagePicker'
import ListField from '../components/ListField'
import PageHeader from '../components/PageHeader'
import Toggle from '../components/Toggle'

const emptyForm = {
  title: '',
  slug: '',
  short: '',
  description: '',
  offerings: [],
  iconName: 'Zap',
  image: '',
  order: 0,
  isActive: true,
}

function ServicesAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const [confirmItem, setConfirmItem] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [busyId, setBusyId] = useState('')

  const load = async () => {
    try {
      const { data } = await api.get('/admin/services')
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

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return items
    return items.filter((item) =>
      [item.title, item.slug, item.short].some((value) =>
        String(value || '').toLowerCase().includes(term),
      ),
    )
  }, [items, search])

  const openCreate = () => {
    const nextOrder = items.reduce((max, item) => Math.max(max, item.order || 0), 0) + 10
    setEditing(null)
    setForm({ ...emptyForm, order: nextOrder })
    setModalOpen(true)
  }

  const openEdit = (item) => {
    setEditing(item)
    setForm({
      title: item.title || '',
      slug: item.slug || '',
      short: item.short || '',
      description: item.description || '',
      offerings: item.offerings || [],
      iconName: item.iconName || 'Zap',
      image: item.image || '',
      order: item.order || 0,
      isActive: item.isActive !== false,
    })
    setModalOpen(true)
  }

  const update = (field) => (value) => setForm((current) => ({ ...current, [field]: value }))

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.title.trim()) {
      toast.error('Please enter a service title.')
      return
    }

    setSaving(true)
    try {
      const payload = {
        ...form,
        offerings: form.offerings.map((item) => item.trim()).filter(Boolean),
      }

      if (editing) {
        await api.put(`/admin/services/${editing._id}`, payload)
        toast.success('Service updated.')
      } else {
        await api.post('/admin/services', payload)
        toast.success('Service created.')
      }

      setModalOpen(false)
      await load()
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  const toggleActive = async (item) => {
    setBusyId(item._id)
    try {
      await api.put(`/admin/services/${item._id}`, { isActive: !item.isActive })
      setItems((current) =>
        current.map((row) =>
          row._id === item._id ? { ...row, isActive: !item.isActive } : row,
        ),
      )
      toast.success(item.isActive ? 'Service hidden from website.' : 'Service published.')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setBusyId('')
    }
  }

  const handleDelete = async () => {
    if (!confirmItem) return
    setDeleting(true)

    try {
      await api.delete(`/admin/services/${confirmItem._id}`)
      toast.success('Service deleted.')
      setConfirmItem(null)
      await load()
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Services"
        description={`${items.length} services · shown on the Services page and homepage.`}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
          >
            <Plus className="h-4 w-4" />
            Add Service
          </button>
        }
      />

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5">
        <div className="flex flex-col gap-3 border-b border-navy/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search services…"
              className={`${inputClass} pl-9`}
            />
          </div>
          <p className="text-xs text-navy/45">
            Toggle the switch to show or hide a service on the website.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-brand-orange" />
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Wrench}
            title={search ? 'No matching services' : 'No services yet'}
            message={
              search
                ? 'Try a different search term.'
                : 'Create your first service to show it on the website.'
            }
            action={
              !search && (
                <button
                  type="button"
                  onClick={openCreate}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Plus className="h-4 w-4" />
                  Add Service
                </button>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-section/60 text-left text-[11px] uppercase tracking-wide text-navy/45">
                <tr>
                  <th className="px-4 py-3 font-semibold">Service</th>
                  <th className="hidden px-4 py-3 font-semibold sm:table-cell">Icon</th>
                  <th className="hidden px-4 py-3 font-semibold md:table-cell">Order</th>
                  <th className="px-4 py-3 font-semibold">Active</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/5">
                {filtered.map((item) => {
                  const Icon = getIcon(item.iconName)

                  return (
                    <tr key={item._id} className="transition hover:bg-section/40">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-section text-navy/30">
                            {item.image ? (
                              <img
                                src={resolveImage(item.image)}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <ImageIcon className="h-5 w-5" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-navy">{item.title}</p>
                            <p className="max-w-[260px] truncate text-xs text-navy/45">
                              {item.short || item.slug}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="hidden px-4 py-3 sm:table-cell">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-section px-2 py-1 text-xs font-medium text-navy/60">
                          <Icon className="h-3.5 w-3.5 text-brand-orange" />
                          {item.iconName}
                        </span>
                      </td>
                      <td className="hidden px-4 py-3 text-navy/60 md:table-cell">{item.order}</td>
                      <td className="px-4 py-3">
                        <Toggle
                          checked={item.isActive !== false}
                          onChange={() => toggleActive(item)}
                          disabled={busyId === item._id}
                          label={`Toggle ${item.title}`}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            className="rounded-lg p-2 text-navy/50 transition hover:bg-section hover:text-brand-orange"
                            aria-label={`Edit ${item.title}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmItem(item)}
                            className="rounded-lg p-2 text-navy/50 transition hover:bg-red-50 hover:text-red-600"
                            aria-label={`Delete ${item.title}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminModal
        open={modalOpen}
        title={editing ? 'Edit service' : 'Add service'}
        subtitle="This content is shown on the Services page and service detail page."
        onClose={() => !saving && setModalOpen(false)}
        footer={
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              disabled={saving}
              className="rounded-lg border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy/5 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="service-form"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange-dark disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Save changes' : 'Create service'}
            </button>
          </div>
        }
      >
        <form id="service-form" className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title" htmlFor="title" required>
              <input
                id="title"
                type="text"
                value={form.title}
                onChange={(event) => update('title')(event.target.value)}
                placeholder="e.g. LT & HT Turnkey Jobs"
                className={inputClass}
              />
            </Field>

            <Field label="URL slug" htmlFor="slug" hint="Leave blank to auto-generate.">
              <input
                id="slug"
                type="text"
                value={form.slug}
                onChange={(event) => update('slug')(event.target.value)}
                placeholder="lt-ht-turnkey-jobs"
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Short description" htmlFor="short" hint="Shown on service cards.">
            <textarea
              id="short"
              rows="2"
              value={form.short}
              onChange={(event) => update('short')(event.target.value)}
              placeholder="One line summary of this service"
              className={inputClass}
            />
          </Field>

          <Field label="Full description" htmlFor="description" hint="Shown on the service detail page.">
            <textarea
              id="description"
              rows="4"
              value={form.description}
              onChange={(event) => update('description')(event.target.value)}
              placeholder="Explain what this service includes…"
              className={inputClass}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Icon" htmlFor="iconName">
              <select
                id="iconName"
                value={form.iconName}
                onChange={(event) => update('iconName')(event.target.value)}
                className={inputClass}
              >
                {ICON_NAMES.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Display order" htmlFor="order" hint="Lower numbers appear first.">
              <input
                id="order"
                type="number"
                value={form.order}
                onChange={(event) => update('order')(Number(event.target.value))}
                className={inputClass}
              />
            </Field>
          </div>

          <ImagePicker value={form.image} onChange={update('image')} />

          <ListField
            label="What we offer"
            hint="These bullet points appear on the service page."
            value={form.offerings}
            onChange={update('offerings')}
            placeholder="e.g. Industrial plant electrification"
          />

          <div className="flex items-center gap-3 rounded-lg border border-navy/10 bg-section/60 px-4 py-3">
            <Toggle
              checked={form.isActive}
              onChange={update('isActive')}
              label="Service active"
            />
            <div>
              <p className="text-sm font-semibold text-navy">Visible on website</p>
              <p className="text-xs text-navy/50">Turn off to hide this service without deleting it.</p>
            </div>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(confirmItem)}
        title="Delete service?"
        message={`"${confirmItem?.title}" will be permanently removed from the website. This cannot be undone.`}
        confirmLabel="Delete service"
        loading={deleting}
        onClose={() => setConfirmItem(null)}
        onConfirm={handleDelete}
      />
    </>
  )
}

export default ServicesAdmin
