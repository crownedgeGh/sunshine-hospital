import { createBrowserRouter } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Doctors from '@/pages/Doctors'
import Departments from '@/pages/Departments'
import DepartmentDetail from '@/pages/DepartmentDetail'
import Appointment from '@/pages/Appointment'
import HealthPackages from '@/pages/HealthPackages'
import Testimonials from '@/pages/Testimonials'
import Blog from '@/pages/Blog'
import BlogPost from '@/pages/BlogPost'
import Contact from '@/pages/Contact'
import FAQ from '@/pages/FAQ'
import Emergency from '@/pages/Emergency'
import Careers from '@/pages/Careers'
import PatientPortal from '@/pages/PatientPortal'
import PrivacyPolicy from '@/pages/PrivacyPolicy'
import TermsOfService from '@/pages/TermsOfService'

function NotFound() {
  return (
    <div className="py-32 text-center">
      <p className="text-6xl font-bold text-primary mb-4">404</p>
      <p className="text-xl text-foreground font-semibold mb-2">Page Not Found</p>
      <p className="text-muted-foreground mb-6">The page you're looking for doesn't exist.</p>
      <a href="/" className="text-primary hover:underline font-medium">Go back home</a>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'doctors', element: <Doctors /> },
      { path: 'departments', element: <Departments /> },
      { path: 'departments/:id', element: <DepartmentDetail /> },
      { path: 'appointment', element: <Appointment /> },
      { path: 'health-packages', element: <HealthPackages /> },
      { path: 'testimonials', element: <Testimonials /> },
      { path: 'blog', element: <Blog /> },
      { path: 'blog/:slug', element: <BlogPost /> },
      { path: 'contact', element: <Contact /> },
      { path: 'faq', element: <FAQ /> },
      { path: 'emergency', element: <Emergency /> },
      { path: 'careers', element: <Careers /> },
      { path: 'patient-portal', element: <PatientPortal /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      { path: 'terms-of-service', element: <TermsOfService /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
