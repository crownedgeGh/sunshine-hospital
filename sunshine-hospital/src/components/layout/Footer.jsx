import { Link } from 'react-router-dom'
import { Separator } from '@/components/ui/separator'
import {
  RiSunLine,
  RiPhoneLine,
  RiMailLine,
  RiMapPinLine,
  RiTwitterXLine,
  RiFacebookBoxLine,
  RiInstagramLine,
  RiYoutubeLine,
  RiLinkedinBoxLine,
} from 'react-icons/ri'

const quickLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Departments', to: '/departments' },
  { label: 'Health Packages', to: '/health-packages' },
  { label: 'Book Appointment', to: '/appointment' },
  { label: 'Patient Portal', to: '/patient-portal' },
]

const departments = [
  { label: 'Cardiology', to: '/departments/cardiology' },
  { label: 'Orthopedics', to: '/departments/orthopedics' },
  { label: 'Neurology', to: '/departments/neurology' },
  { label: 'Oncology', to: '/departments/oncology' },
  { label: 'Gynecology', to: '/departments/gynecology' },
  { label: 'Pediatrics', to: '/departments/pediatrics' },
]

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-foreground mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <RiSunLine className="h-5 w-5" />
              </span>
              <span>
                Sunshine <span className="text-primary">Hospitals</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Committed to delivering compassionate, world-class healthcare to every patient. Your health is our mission.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <RiTwitterXLine className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <RiFacebookBoxLine className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <RiInstagramLine className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <RiYoutubeLine className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <RiLinkedinBoxLine className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Departments</h3>
            <ul className="space-y-2">
              {departments.map((dept) => (
                <li key={dept.to}>
                  <Link to={dept.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {dept.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:18001234567" className="flex items-start gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <RiPhoneLine className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>1800-123-4567 (Toll Free)</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@sunshinehospitals.in" className="flex items-start gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <RiMailLine className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>info@sunshinehospitals.in</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <RiMapPinLine className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>42, MG Road, Bangalore – 560001, Karnataka</span>
                </div>
              </li>
              <li className="pt-1">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Emergency</p>
                <a href="tel:18001234999" className="text-sm text-destructive font-semibold hover:underline">
                  1800-123-4999 (24/7)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Separator />

      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          Developed By :{' '}
          <a href="https://crownedgetechnologies.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
            Crown Edge Technologies
          </a>
        </p>
        <div className="flex items-center gap-4">
          <Link to="/privacy-policy" className="text-xs text-muted-foreground hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="text-xs text-muted-foreground hover:text-primary transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  )
}
