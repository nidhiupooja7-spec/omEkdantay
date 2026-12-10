import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import { AuthProvider } from './admin/AuthContext'
import AppRoutes from './routes/AppRoutes'

const routerBase = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '') || '/'

function App() {
  return (
    <BrowserRouter basename={routerBase}>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif',
              fontSize: '14px',
              color: '#012681',
              borderRadius: '10px',
              border: '1px solid rgba(1, 38, 129, 0.08)',
            },
            success: { iconTheme: { primary: '#f98a04', secondary: '#ffffff' } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
