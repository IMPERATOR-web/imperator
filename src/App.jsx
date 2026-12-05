import { Routes, Route, Outlet } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Snowfall from './components/Snowfall'
import Home from './pages/Home'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Styles from './pages/Styles'
import Interior from './pages/Interior'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import AdminLayout from './admin/AdminLayout'
import AdminLogin from './admin/AdminLogin'
import AdminDashboard from './admin/AdminDashboard'
import AdminHouses from './admin/AdminHouses'

/* Public pages share the site header and footer */
function SiteLayout() {
  return (
    <>
      <Snowfall />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/styles" element={<Styles />} />
          <Route path="/interior" element={<Interior />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="houses" element={<AdminHouses />} />
        </Route>
      </Routes>
    </>
  )
}
