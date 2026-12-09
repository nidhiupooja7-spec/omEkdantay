import { useEffect, useMemo, useState } from 'react'
import { FolderKanban, ImageIcon, Loader2, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

import { api, getErrorMessage } from '../api'
import { resolveImage } from '../../services/api'
import AdminModal from '../components/AdminModal'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import Field, { inputClass } from '../components/Field'
import ImagePicker from '../components/ImagePicker'
import ListField from '../components/ListField'
import PageHeader from '../components/PageHeader'
import Toggle from '../components/Toggle'

const CATEGORIES = [
  'Turnkey',
  'Panel Manufacturing',
  'Street Lighting',
  'High Mast',
  'Stadium Lighting',
  'Building Lighting',
  'Feeder Pillars',
]

const emptyForm = {
  title: '',
  slug: '',
  category: 'Turnkey',
  location: '',
  summary: '',
  description: '',
  scope: [],
  image: '',
  order: 0,
  isActive: true,
}

function ProjectsAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const [confirmItem, setConfirmItem] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [busyId, setBusyId] = useState('')

  const load = async () => {
    try {
      const { data } = await api.get('/admin/projects')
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

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.category).filter(Boolean)))],
    [items],
  )

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return items.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category
      const matchesSearch =
        !term ||
        [item.title, item.location, item.category].some((value) =>
          String(value || '').toLowerCase().includes(term),
        )
      return matchesCategory && matchesSearch
    })
  }, [items, search, category])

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
      category: item.category || 'Turnkey',
      location: item.location || '',
      summary: item.summary || '',
      description: item.description || '',
      scope: item.scope || [],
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
      toast.error('Please enter a project title.')
      return
    }

    if (!form.category.trim()) {
      toast.error('Please choose a project category.')
      return
    }

    setSaving(true)
    try {
      const payload = {
        ...form,
        category: form.category.trim(),
        scope: form.scope.map((item) => item.trim()).filter(Boolean),
      }

      if (editing) {
        await api.put(`/admin/projects/${editing._id}`, payload)
        toast.success('Project updated.')
      } else {
        await api.post('/admin/projects', payload)
        toast.success('Project created.')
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
      await api.put(`/admin/projects/${item._id}`, { isActive: !item.isActive })
      setItems((current) =>
        current.map((row) =>
          row._id === item._id ? { ...row, isActive: !item.isActive } : row,
        ),
      )
      toast.success(item.isActive ? 'Project hidden from website.' : 'Project published.')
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
      await api.delete(`/admin/projects/${confirmItem._id}`)
      toast.success('Project deleted.')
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
        title="Projects"
        description={`${items.length} projects · shown on the Projects page and homepage.`}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark"
          >
            <Plus className="h-4 w-4" />
            Add Project
          </button>
        }
      />

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5">
        <div className="flex flex-col gap-3 border-b border-navy/10 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects…"
              className={`${inputClass} pl-9`}
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  category === item
                    ? 'bg-brand-orange text-white'
                    : 'bg-section text-navy/60 hover:text-brand-orange'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-6 w-6 animate-spin text-brand-orange" />
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title={search || category !== 'All' ? 'No matching projects' : 'No projects yet'}
            message={
              search || category !== 'All'
                ? 'Try a different search term or category.'
                : 'Add your first project to build the portfolio.'
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-section/60 text-left text-[11px] uppercase tracking-wide text-navy/45">
                <tr>
                  <th className="px-4 py-3 font-semibold">Project</th>
                  <th className="hidden px-4 py-3 font-semibold sm:table-cell">Category</th>
                  <th className="hidden px-4 py-3 font-semibold md:table-cell">Order</th>
                  <th className="px-4 py-3 font-semibold">Active</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/5">
                {filtered.map((item) => (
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
                            {item.location || item.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      <span className="rounded-md bg-section px-2 py-1 text-xs font-medium text-navy/60">
                        {item.category}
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminModal
        open={modalOpen}
        title={editing ? 'Edit project' : 'Add project'}
        subtitle="Projects appear on the Projects page and project detail page."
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
              form="project-form"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange-dark disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {editing ? 'Save changes' : 'Create project'}
            </button>
          </div>
        }
      >
        <form id="project-form" className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title" htmlFor="project-title" required>
              <input
                id="project-title"
                type="text"
                value={form.title}
                onChange={(event) => update('title')(event.target.value)}
                placeholder="e.g. Highway LED Street Lighting"
                className={inputClass}
              />
            </Field>

            <Field label="URL slug" htmlFor="project-slug" hint="Leave blank to auto-generate.">
              <input
                id="project-slug"
                type="text"
                value={form.slug}
                onChange={(event) => update('slug')(event.target.value)}
                placeholder="highway-led-street-lighting"
                className={inputClass}
              />
            </Field>

            <Field label="Category" htmlFor="project-category" required>
              <input
                id="project-category"
                type="text"
                list="project-category-options"
                value={form.category}
                onChange={(event) => update('category')(event.target.value)}
                placeholder="Turnkey"
                className={inputClass}
              />
              <datalist id="project-category-options">
                {CATEGORIES.map((item) => (
                  <option key={item} value={item} />
                ))}
              </datalist>
            </Field>

            <Field label="Location" htmlFor="project-location">
              <input
                id="project-location"
                type="text"
                value={form.location}
                onChange={(event) => update('location')(event.target.value)}
                placeholder="Pune, Maharashtra"
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Short summary" htmlFor="project-summary" hint="Shown on project cards.">
            <textarea
              id="project-summary"
              rows="2"
              value={form.summary}
              onChange={(event) => update('summary')(event.target.value)}
              placeholder="One line summary of the project"
              className={inputClass}
            />
          </Field>

          <Field label="Full description" htmlFor="project-description">
            <textarea
              id="project-description"
              rows="4"
              value={form.description}
              onChange={(event) => update('description')(event.target.value)}
              placeholder="Describe the scope and outcome of this project…"
              className={inputClass}
            />
          </Field>

          <ImagePicker value={form.image} onChange={update('image')} />

          <ListField
            label="Scope of work"
            hint="These points appear on the project detail page."
            value={form.scope}
            onChange={update('scope')}
            placeholder="e.g. Octagonal pole supply"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Display order" htmlFor="project-order" hint="Lower numbers appear first.">
              <input
                id="project-order"
                type="number"
                value={form.order}
                onChange={(event) => update('order')(Number(event.target.value))}
                className={inputClass}
              />
            </Field>

            <div className="flex items-center gap-3 self-end rounded-lg border border-navy/10 bg-section/60 px-4 py-3">
              <Toggle
                checked={form.isActive}
                onChange={update('isActive')}
                label="Project active"
              />
              <p className="text-sm font-semibold text-navy">Visible on website</p>
            </div>
          </div>
        </form>
      </AdminModal>

      <ConfirmDialog
        open={Boolean(confirmItem)}
        title="Delete project?"
        message={`"${confirmItem?.title}" will be permanently removed from the portfolio. This cannot be undone.`}
        confirmLabel="Delete project"
        loading={deleting}
        onClose={() => setConfirmItem(null)}
        onConfirm={handleDelete}
      />
    </>
  )
}

export default ProjectsAdmin
