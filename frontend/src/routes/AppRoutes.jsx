import { Navigate, Route, Routes } from 'react-router-dom'

import AdminLayout from '../admin/AdminLayout'
import ProtectedRoute from '../admin/ProtectedRoute'
import AccountAdmin from '../admin/pages/AccountAdmin'
import Dashboard from '../admin/pages/Dashboard'
import EnquiriesAdmin from '../admin/pages/EnquiriesAdmin'
import Login from '../admin/pages/Login'
import ProductsAdmin from '../admin/pages/ProductsAdmin'
import ProjectsAdmin from '../admin/pages/ProjectsAdmin'
import ServicesAdmin from '../admin/pages/ServicesAdmin'
import SettingsAdmin from '../admin/pages/SettingsAdmin'
import MainLayout from '../components/layout/MainLayout'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Gallery from '../pages/Gallery'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'
import ProductDetails from '../pages/ProductDetails'
import Products from '../pages/Products'
import ProjectDetails from '../pages/ProjectDetails'
import Projects from '../pages/Projects'
import ServiceDetails from '../pages/ServiceDetails'
import Services from '../pages/Services'

function AppRoutes() {
  return (
    <Routes>
      {/* Admin */}
      <Route path="/admin/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="services" element={<ServicesAdmin />} />
        <Route path="projects" element={<ProjectsAdmin />} />
        <Route path="products" element={<ProductsAdmin />} />
        <Route path="enquiries" element={<EnquiriesAdmin />} />
        <Route path="settings" element={<SettingsAdmin />} />
        <Route path="account" element={<AccountAdmin />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>

      {/* Public website */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route
          path="/services/control-panel-manufacturing"
          element={<Navigate to="/services" replace />}
        />
        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
