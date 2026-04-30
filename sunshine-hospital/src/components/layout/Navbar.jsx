import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { RiMenuLine, RiSunLine, RiPhoneLine } from 'react-icons/ri'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Departments', to: '/departments' },
  { label: 'Health Packages', to: '/health-packages' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm' : 'bg-background border-b border-border'
      }`}
    >
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <RiSunLine className="h-5 w-5" />
          </span>
          <span>
            Sunshine <span className="text-primary">Hospitals</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive ? 'text-primary bg-accent' : 'text-foreground hover:text-primary hover:bg-accent'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:18001234567" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
            <RiPhoneLine className="h-4 w-4" />
            <span>1800-123-4567</span>
          </a>
          <Button variant="outline" size="sm" onClick={() => navigate('/patient-portal')}>
            Patient Portal
          </Button>
          <Button size="sm" onClick={() => navigate('/appointment')}>
            Book Appointment
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <RiMenuLine className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 flex flex-col">
            <SheetHeader className="mb-4">
              <SheetTitle className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <RiSunLine className="h-5 w-5" />
                </span>
                Sunshine Hospitals
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 flex-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      isActive ? 'text-primary bg-accent' : 'text-foreground hover:text-primary hover:bg-accent'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
              <a href="tel:18001234567" className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <RiPhoneLine className="h-4 w-4" />
                1800-123-4567 (Toll Free)
              </a>
              <Button variant="outline" onClick={() => { navigate('/patient-portal'); setOpen(false) }}>
                Patient Portal
              </Button>
              <Button onClick={() => { navigate('/appointment'); setOpen(false) }}>
                Book Appointment
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
