import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Contact,
  FolderKanban,
  Loader2,
  MessageSquare,
  Package,
  Plus,
  RefreshCw,
  Wrench,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

import { api, getErrorMessage } from '../api'
import { useAuth } from '../AuthContext'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'
import EmptyState from '../components/EmptyState'

const STAT_CARDS = [
  {
    key: 'services',
    label: 'Services',
    icon: Wrench,
    to: '/admin/services',
    tone: 'bg-brand-orange/10 text-brand-orange',
  },
  {
    key: 'projects',
    label: 'Projects',
    icon: FolderKanban,
    to: '/admin/projects',
    tone: 'bg-blue-50 text-blue-600',
  },
  {
    key: 'products',
    label: 'Products',
    icon: Package,
    to: '/admin/products',
    tone: 'bg-violet-50 text-violet-600',
  },
  {
    key: 'enquiries',
    label: 'New enquiries',
    icon: MessageSquare,
    to: '/admin/enquiries',
    tone: 'bg-emerald-50 text-emerald-600',
  },
]

const QUICK_ACTIONS = [
  { label: 'Add a service', to: '/admin/services', icon: Wrench },
  { label: 'Add a project', to: '/admin/projects', icon: FolderKanban },
  { label: 'Add a product', to: '/admin/products', icon: Package },
  { label: 'Update contact details', to: '/admin/settings', icon: Contact },
]

const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

function Dashboard() {
  const { admin } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const loadStats = async (silent = false) => {
    if (silent) setRefreshing(true)
    else setLoading(true)

    try {
      const { data } = await api.get('/admin/stats')
      setStats(data)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    loadStats()
  }, [])

  const valueFor = (card) => {
    if (!stats) return '—'
    if (card.key === 'enquiries') return stats.enquiries?.new ?? 0
    return stats[card.key] ?? 0
  }

  return (
    <>
      <PageHeader
        title={`Welcome back, ${(admin?.name || 'Admin').split(' ')[0]} 👋`}
        description="Here is what is happening on your website today."
        actions={
          <button
            type="button"
            onClick={() => loadStats(true)}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-navy/15 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy transition hover:border-brand-orange hover:text-brand-orange disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        }
      />

      {loading ? (
        <div className="flex items-center justify-center rounded-2xl bg-white py-20 shadow-sm ring-1 ring-navy/5">
          <Loader2 className="h-6 w-6 animate-spin text-brand-orange" />
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {STAT_CARDS.map((card) => {
              const Icon = card.icon
              const value = valueFor(card)

              return (
                <Link
                  key={card.key}
                  to={card.to}
                  className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy/5"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-navy/20 transition group-hover:text-brand-orange" />
                  </div>
                  <p className="mt-4 text-3xl font-extrabold leading-none text-navy">{value}</p>
                  <p className="mt-1 text-sm font-medium text-navy/55">{card.label}</p>
                  {card.key === 'enquiries' && stats?.enquiries?.total > 0 && (
                    <p className="mt-2 text-[11px] text-navy/40">
                      {stats.enquiries.total} total · {stats.enquiries.replied} replied
                    </p>
                  )}
                </Link>
              )
            })}
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-3">
            {/* Recent enquiries */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 xl:col-span-2">
              <div className="flex items-center justify-between gap-3 border-b border-navy/10 px-5 py-4">
                <div>
                  <h2 className="font-extrabold text-navy">Recent enquiries</h2>
                  <p className="text-xs text-navy/50">Latest messages from the contact form.</p>
                </div>
                <Link
                  to="/admin/enquiries"
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-orange transition hover:text-brand-orange-dark"
                >
                  View all
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {stats?.recentEnquiries?.length ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-section/60 text-left text-[11px] uppercase tracking-wide text-navy/45">
                      <tr>
                        <th className="px-5 py-2.5 font-semibold">Name</th>
                        <th className="px-5 py-2.5 font-semibold">Phone</th>
                        <th className="px-5 py-2.5 font-semibold">Status</th>
                        <th className="px-5 py-2.5 font-semibold">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-navy/5">
                      {stats.recentEnquiries.map((enquiry) => (
                        <tr key={enquiry._id} className="transition hover:bg-section/40">
                          <td className="px-5 py-3">
                            <p className="font-semibold text-navy">{enquiry.name}</p>
                            <p className="max-w-[220px] truncate text-xs text-navy/45">
                              {enquiry.service || enquiry.message}
                            </p>
                          </td>
                          <td className="whitespace-nowrap px-5 py-3 text-navy/65">{enquiry.phone}</td>
                          <td className="px-5 py-3">
                            <StatusBadge status={enquiry.status} />
                          </td>
                          <td className="whitespace-nowrap px-5 py-3 text-xs text-navy/50">
                            {formatDate(enquiry.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState
                  icon={MessageSquare}
                  title="No enquiries yet"
                  message="When a visitor submits the contact form, it will appear here."
                />
              )}
            </div>

            {/* Quick actions */}
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/5">
              <h2 className="font-extrabold text-navy">Quick actions</h2>
              <p className="text-xs text-navy/50">Jump straight to the section you need.</p>

              <div className="mt-4 space-y-2">
                {QUICK_ACTIONS.map((action) => {
                  const Icon = action.icon
                  return (
                    <Link
                      key={action.label}
                      to={action.to}
                      className="group flex items-center gap-3 rounded-xl border border-navy/10 px-3.5 py-3 text-sm font-semibold text-navy transition hover:border-brand-orange/40 hover:bg-section"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-section text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex-1">{action.label}</span>
                      <Plus className="h-4 w-4 text-navy/25 transition group-hover:text-brand-orange" />
                    </Link>
                  )
                })}
              </div>

              <div className="mt-5 rounded-xl bg-navy p-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-orange">
                  Tip
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/75">
                  Changes you save here appear on the public website immediately — no code changes
                  needed.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Dashboard
