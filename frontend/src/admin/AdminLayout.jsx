import { useEffect, useState } from 'react'
import {
  Contact,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

import { api } from './api'
import { useAuth } from './AuthContext'
import { resolveImage } from '../services/api'

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [{ to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true }],
  },
  {
    label: 'Website Content',
    items: [
      { to: '/admin/services', label: 'Services', icon: Wrench },
      { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
      { to: '/admin/products', label: 'Products', icon: Package },
    ],
  },
  {
    label: 'Communication',
    items: [
      { to: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare, badge: 'enquiries' },
      { to: '/admin/settings', label: 'Contact Details', icon: Contact },
    ],
  },
  {
    label: 'Account',
    items: [{ to: '/admin/account', label: 'Admin Account', icon: ShieldCheck }],
  },
]

const TITLES = {
  '/admin': ['Dashboard', 'A quick overview of your website content and enquiries.'],
  '/admin/services': ['Services', 'Create, edit and remove the services shown on the website.'],
  '/admin/projects': ['Projects', 'Manage the project portfolio and client work.'],
  '/admin/products': ['Products', 'Manage the product catalogue and categories.'],
  '/admin/enquiries': ['Enquiries', 'Read and respond to enquiries submitted from the website.'],
  '/admin/settings': ['Contact Details', 'Update the contact information shown across the site.'],
  '/admin/account': ['Admin Account', 'Manage your login and password.'],
}

function Brand() {
  return (
    <Link to="/admin" className="flex items-center gap-3 px-2">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1">
        <img src={resolveImage('/image.png')} alt="OM Ekdantay Electricals" className="h-full w-full object-contain" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-extrabold tracking-wide text-white">OM EKDANTAY</span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-orange">
          Admin Panel
        </span>
      </span>
    </Link>
  )
}

function AdminLayout() {
  const { admin, logout } = useAuth()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [newEnquiries, setNewEnquiries] = useState(0)

  const [title, description] = TITLES[pathname] || ['Admin', 'Manage your website content.']

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    let active = true
    api
      .get('/admin/stats')
      .then(({ data }) => {
        if (active) setNewEnquiries(data?.enquiries?.new || 0)
      })
      .catch(() => { })
    return () => {
      active = false
    }
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const sidebar = (
    <div className="flex h-full flex-col bg-navy">
      <div className="flex items-center justify-between px-4 py-5">
        <Brand />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-lg p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
              {group.label}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon

                if (item.disabled) {
                  return (
                    <li key={item.label}>
                      <span className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/25">
                        <Icon className="h-[18px] w-[18px]" />
                        {item.label}
                      </span>
                    </li>
                  )
                }

                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive
                          ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      <span className="flex-1">{item.label}</span>
                      {item.badge === 'enquiries' && newEnquiries > 0 && (
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-navy">
                          {newEnquiries}
                        </span>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 transition hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-[18px] w-[18px]" />
          View website
        </Link>
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 transition hover:bg-red-500/15 hover:text-red-300"
        >
          <LogOut className="h-[18px] w-[18px]" />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-navy">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-navy/60 backdrop-blur-sm transition-opacity ${open ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`absolute inset-y-0 left-0 w-72 max-w-[85vw] transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
          {sidebar}
        </div>
      </div>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-navy/10 bg-white/90 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3 md:px-6">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 text-navy transition hover:bg-section lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-navy/40">
                Admin <span className="text-navy/25">/</span>
                <span className="text-brand-orange">{title}</span>
              </p>
              <h1 className="truncate text-lg font-extrabold leading-tight text-navy sm:text-xl">
                {title}
              </h1>
              <p className="hidden truncate text-xs text-navy/50 sm:block">{description}</p>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="/"
                className="hidden items-center gap-1.5 rounded-lg border border-navy/15 px-3 py-2 text-xs font-semibold text-navy transition hover:border-brand-orange hover:text-brand-orange md:inline-flex"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Website
              </Link>

              <div className="flex items-center gap-2 rounded-lg bg-section px-2.5 py-1.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-xs font-bold text-brand-orange">
                  {(admin?.name || admin?.email || 'A').slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden leading-tight sm:block">
                  <span className="block max-w-[140px] truncate text-xs font-bold text-navy">
                    {admin?.name || 'Administrator'}
                  </span>
                  <span className="block text-[10px] text-navy/50">{admin?.email}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={logout}
                className="rounded-lg p-2 text-navy/50 transition hover:bg-red-50 hover:text-red-600"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-5 md:px-6 md:py-6">
          <Outlet />
        </main>

        <footer className="border-t border-navy/5 px-4 py-4 text-center text-[11px] text-navy/35 md:px-6">
          OM Ekdantay Electricals · Admin Panel
        </footer>
      </div>
    </div>
  )
}

export default AdminLayout
