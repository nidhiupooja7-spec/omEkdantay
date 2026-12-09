import { useState } from 'react'
import { KeyRound, Loader2, Lock, ShieldCheck, User } from 'lucide-react'
import toast from 'react-hot-toast'

import { api, getErrorMessage } from '../api'
import { useAuth } from '../AuthContext'
import Field, { inputClass } from '../components/Field'
import PageHeader from '../components/PageHeader'

const emptyForm = { currentPassword: '', newPassword: '', confirmPassword: '' }

function AccountAdmin() {
  const { admin } = useAuth()
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const update = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.currentPassword || !form.newPassword) {
      toast.error('Please fill in all password fields.')
      return
    }

    if (form.newPassword.length < 4) {
      toast.error('New password must be at least 4 characters.')
      return
    }

    if (form.newPassword !== form.confirmPassword) {
      toast.error('New password and confirmation do not match.')
      return
    }

    setSaving(true)
    try {
      await api.put('/auth/password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      })
      toast.success('Password updated successfully.')
      setForm(emptyForm)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <PageHeader
        title="Admin Account"
        description="Your login details and password for the admin dashboard."
      />

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/5">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-lg font-extrabold text-brand-orange">
                {(admin?.name || admin?.email || 'A').slice(0, 1).toUpperCase()}
              </span>
              <div>
                <h2 className="font-extrabold text-navy">{admin?.name || 'Administrator'}</h2>
                <p className="text-xs text-navy/50">Role: {admin?.role || 'admin'}</p>
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <div>
                  <dt className="text-xs text-navy/45">Name</dt>
                  <dd className="font-semibold text-navy">{admin?.name || 'Administrator'}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <div>
                  <dt className="text-xs text-navy/45">Login email</dt>
                  <dd className="font-semibold text-navy">{admin?.email}</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl bg-navy p-5 text-white">
            <p className="flex items-center gap-2 text-sm font-bold">
              <KeyRound className="h-4 w-4 text-brand-orange" />
              Security tip
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              The default login is <span className="font-semibold text-white">admin / admin</span>.
              Change the password after your first sign-in to keep the dashboard secure.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/5 md:p-6 lg:col-span-3"
        >
          <div>
            <h2 className="font-extrabold text-navy">Change password</h2>
            <p className="text-sm text-navy/50">Use at least 4 characters for the new password.</p>
          </div>

          <Field label="Current password" htmlFor="currentPassword" required>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
              <input
                id="currentPassword"
                type="password"
                autoComplete="current-password"
                value={form.currentPassword}
                onChange={update('currentPassword')}
                className={`${inputClass} pl-9`}
              />
            </div>
          </Field>

          <Field label="New password" htmlFor="newPassword" required>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
              <input
                id="newPassword"
                type="password"
                autoComplete="new-password"
                value={form.newPassword}
                onChange={update('newPassword')}
                className={`${inputClass} pl-9`}
              />
            </div>
          </Field>

          <Field label="Confirm new password" htmlFor="confirmPassword" required>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={update('confirmPassword')}
                className={`${inputClass} pl-9`}
              />
            </div>
          </Field>

          <div className="flex justify-end border-t border-navy/10 pt-5">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-orange-dark disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Update password
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default AccountAdmin
