import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

import { getErrorMessage } from '../api'
import { useAuth } from '../AuthContext'
import { resolveImage } from '../../services/api'
import { inputClass, labelClass } from '../components/Field'

const FEATURES = [
  'Manage services, projects and products in one place',
  'Read and respond to website enquiries',
  'Update phone numbers, email and office address',
]

function Login() {
  const { admin, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: 'admin', password: 'admin' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const redirectTo = location.state?.from?.pathname || '/admin'

  useEffect(() => {
    if (admin) navigate('/admin', { replace: true })
  }, [admin, navigate])

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!form.email.trim() || !form.password) {
      setError('Please enter both email and password.')
      return
    }

    setLoading(true)
    setError('')

    try {
      await login(form.email.trim(), form.password)
      toast.success('Welcome back!')
      navigate(redirectTo, { replace: true })
    } catch (loginError) {
      const message = getErrorMessage(loginError)
      setError(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen bg-section lg:grid-cols-2">
      {/* Brand panel */}
      <section className="relative isolate hidden overflow-hidden bg-navy p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand-orange/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-brand-orange/10 blur-3xl" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:22px_22px] opacity-40" />

        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white p-1.5">
            <img src={resolveImage('/image.png')} alt="OM Ekdantay Electricals" className="h-full w-full object-contain" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-wide">OM EKDANTAY</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-orange">
              Electricals · Pune
            </span>
          </span>
        </Link>

        <div className="max-w-md">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange">
            <span className="h-0.5 w-8 bg-brand-orange" />
            Admin Panel
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight">
            Manage your website <span className="text-brand-orange">with confidence.</span>
          </h1>
          <p className="mt-4 leading-relaxed text-white/65">
            One secure dashboard for your services, projects, products, contact details and customer
            enquiries.
          </p>

          <ul className="mt-7 space-y-3">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-white/75">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-brand-orange">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <p className="flex items-center gap-2 text-xs text-white/45">
          <Zap className="h-4 w-4 text-brand-orange" />
          Powering Pune since 1998 · LT &amp; HT electrical turnkey solutions
        </p>
      </section>

      {/* Form panel */}
      <section className="flex items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-navy/55 transition hover:text-brand-orange"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to website
          </Link>

          <div className="rounded-2xl bg-white p-6 shadow-xl shadow-navy/5 ring-1 ring-navy/5 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-brand-orange">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold text-navy">Admin sign in</h2>
            <p className="mt-1 text-sm text-navy/55">
              Please sign in with your administrator credentials.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
                  <input
                    id="email"
                    type="text"
                    autoComplete="username"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="admin"
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/35" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={form.password}
                    onChange={update('password')}
                    placeholder="Enter password"
                    className={`${inputClass} pl-9 pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-navy/40 transition hover:text-navy"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-orange px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-orange/30 transition hover:bg-brand-orange-dark disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in to dashboard
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 rounded-lg border border-dashed border-navy/15 bg-section px-3 py-2.5 text-center text-xs text-navy/55">
              Demo login: <span className="font-semibold text-navy">admin</span> /{' '}
              <span className="font-semibold text-navy">admin</span>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-navy/40">
            Authorised personnel only. Contact the administrator for access.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Login
