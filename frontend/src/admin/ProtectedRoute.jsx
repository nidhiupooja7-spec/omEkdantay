import { Loader2, ShieldCheck } from 'lucide-react'
import { Navigate, useLocation } from 'react-router-dom'

import { useAuth } from './AuthContext'

function FullPageLoader() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-section text-navy">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-brand-orange">
        <ShieldCheck className="h-7 w-7" />
      </span>
      <p className="flex items-center gap-2 text-sm font-medium text-navy/70">
        <Loader2 className="h-4 w-4 animate-spin text-brand-orange" />
        Checking your session…
      </p>
    </div>
  )
}

function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth()
  const location = useLocation()

  if (loading) return <FullPageLoader />

  if (!admin) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  return children
}

export default ProtectedRoute
