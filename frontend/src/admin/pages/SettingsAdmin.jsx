import { useEffect, useState } from 'react'
import {
  Clock,
  Contact,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Save,
  User,
} from 'lucide-react'
import toast from 'react-hot-toast'

import { api, getErrorMessage } from '../api'
import Field, { inputClass } from '../components/Field'
import ListField from '../components/ListField'
import PageHeader from '../components/PageHeader'

const emptyForm = {
  companyName: '',
  address: '',
  principalContact: '',
  phones: [],
  emails: [],
  whatsapp: '',
  mapEmbed: '',
  workingHours: '',
  indiamart: '',
}

function SettingsAdmin() {
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true

    api
      .get('/admin/settings')
      .then(({ data }) => {
        if (!active) return
        setForm({
          companyName: data.companyName || '',
          address: data.address || '',
          principalContact: data.principalContact || '',
          phones: data.phones || [],
          emails: data.emails || [],
          whatsapp: data.whatsapp || '',
          mapEmbed: data.mapEmbed || '',
          workingHours: data.workingHours || '',
          indiamart: data.indiamart || '',
        })
      })
      .catch((error) => toast.error(getErrorMessage(error)))
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const update = (field) => (value) => setForm((current) => ({ ...current, [field]: value }))

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.companyName.trim()) {
      toast.error('Company name is required.')
      return
    }

    if (form.phones.filter((item) => item.trim()).length === 0) {
      toast.error('Please add at least one phone number.')
      return
    }

    if (form.emails.filter((item) => item.trim()).length === 0) {
      toast.error('Please add at least one email address.')
      return
    }

    setSaving(true)
    try {
      const payload = {
        ...form,
        phones: form.phones.map((item) => item.trim()).filter(Boolean),
        emails: form.emails.map((item) => item.trim()).filter(Boolean),
      }

      const { data } = await api.put('/admin/settings', payload)
      setForm({
        companyName: data.companyName || '',
        address: data.address || '',
        principalContact: data.principalContact || '',
        phones: data.phones || [],
        emails: data.emails || [],
        whatsapp: data.whatsapp || '',
        mapEmbed: data.mapEmbed || '',
        workingHours: data.workingHours || '',
        indiamart: data.indiamart || '',
      })
      toast.success('Contact details updated on the website.')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-2xl bg-white py-20 shadow-sm ring-1 ring-navy/5">
        <Loader2 className="h-6 w-6 animate-spin text-brand-orange" />
      </div>
    )
  }

  return (
    <>
      <PageHeader
        title="Contact Details"
        description="These details are used on the Contact page and enquiry links."
        actions={
          <button
            type="submit"
            form="settings-form"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save changes
          </button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-3">
        <form
          id="settings-form"
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/5 xl:col-span-2 md:p-6"
        >
          <Field label="Company name" htmlFor="companyName" required>
            <input
              id="companyName"
              type="text"
              value={form.companyName}
              onChange={(event) => update('companyName')(event.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Office address" htmlFor="address" required>
            <textarea
              id="address"
              rows="3"
              value={form.address}
              onChange={(event) => update('address')(event.target.value)}
              placeholder="Shop no, building, street, area, city, PIN"
              className={inputClass}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Principal contact" htmlFor="principalContact">
              <input
                id="principalContact"
                type="text"
                value={form.principalContact}
                onChange={(event) => update('principalContact')(event.target.value)}
                placeholder="Amol Ashok Jagtap"
                className={inputClass}
              />
            </Field>

            <Field
              label="WhatsApp number"
              htmlFor="whatsapp"
              hint="With country code, e.g. 919890949777"
            >
              <input
                id="whatsapp"
                type="text"
                value={form.whatsapp}
                onChange={(event) => update('whatsapp')(event.target.value)}
                placeholder="919890949777"
                className={inputClass}
              />
            </Field>
          </div>

          <ListField
            label="Phone numbers"
            hint="Shown on the Contact page and click-to-call links."
            value={form.phones}
            onChange={update('phones')}
            placeholder="+91 98909 49777"
          />

          <ListField
            label="Email addresses"
            hint="Shown on the Contact page and enquiry links."
            value={form.emails}
            onChange={update('emails')}
            placeholder="info@omekdantay.com"
          />

          <Field label="Working hours" htmlFor="workingHours">
            <input
              id="workingHours"
              type="text"
              value={form.workingHours}
              onChange={(event) => update('workingHours')(event.target.value)}
              placeholder="Monday – Saturday, 9:30 AM – 7:00 PM"
              className={inputClass}
            />
          </Field>

          <Field
            label="Google Maps embed URL"
            htmlFor="mapEmbed"
            hint="Use the src URL from the Google Maps 'Embed a map' code."
          >
            <textarea
              id="mapEmbed"
              rows="3"
              value={form.mapEmbed}
              onChange={(event) => update('mapEmbed')(event.target.value)}
              placeholder="https://www.google.com/maps?q=...&output=embed"
              className={`${inputClass} font-mono text-xs`}
            />
          </Field>

          <Field label="IndiaMART profile" htmlFor="indiamart">
            <input
              id="indiamart"
              type="url"
              value={form.indiamart}
              onChange={(event) => update('indiamart')(event.target.value)}
              placeholder="https://www.indiamart.com/your-company/"
              className={inputClass}
            />
          </Field>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-5">
            <p className="text-xs text-navy/45">
              Saved changes appear on the website as soon as this form is submitted.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange-dark disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save changes
            </button>
          </div>
        </form>

        {/* Live preview */}
        <aside className="space-y-4">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/5">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-orange/10 text-brand-orange">
                <Contact className="h-4 w-4" />
              </span>
              <h2 className="font-extrabold text-navy">Contact card preview</h2>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <p className="flex gap-2 text-navy/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>{form.address || 'Office address'}</span>
              </p>

              <div className="flex gap-2 text-navy/70">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span className="flex flex-col">
                  {form.phones.length ? (
                    form.phones.map((item) => <span key={item}>{item}</span>)
                  ) : (
                    <span>Phone numbers</span>
                  )}
                </span>
              </div>

              <div className="flex gap-2 text-navy/70">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span className="flex flex-col break-all">
                  {form.emails.length ? (
                    form.emails.map((item) => <span key={item}>{item}</span>)
                  ) : (
                    <span>Email addresses</span>
                  )}
                </span>
              </div>

              <p className="flex gap-2 text-navy/70">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>{form.principalContact || 'Principal contact'}</span>
              </p>

              <p className="flex gap-2 text-navy/70">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>{form.workingHours || 'Working hours'}</span>
              </p>

              {form.whatsapp && (
                <p className="flex items-center gap-2 text-navy/70">
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                  WhatsApp: {form.whatsapp}
                </p>
              )}

              {form.indiamart && (
                <a
                  href={form.indiamart}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange"
                >
                  IndiaMART profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-navy p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-orange">
              Good to know
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/70">
              The website header and footer use the same company contact details. Keep the numbers
              and email addresses here up to date so every enquiry reaches the right person.
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}

export default SettingsAdmin
