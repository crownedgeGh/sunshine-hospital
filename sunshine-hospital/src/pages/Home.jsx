import heroHospital from '@/public/heroHospital.jpg'
import bedsImage from '@/public/beds.jpg'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import SectionHeader from '@/components/shared/SectionHeader'
import DoctorCard from '@/components/shared/DoctorCard'
import DepartmentCard from '@/components/shared/DepartmentCard'
import TestimonialCard from '@/components/shared/TestimonialCard'
import BlogCard from '@/components/shared/BlogCard'
import { doctors } from '@/data/doctors'
import { departments } from '@/data/departments'
import { testimonials } from '@/data/testimonials'
import { blogPosts } from '@/data/blog'
import {
  RiArrowRightLine,
  RiPhoneLine,
  RiShieldCheckLine,
  RiUserHeartLine,
  RiAwardLine,
  RiHospitalLine,
  RiHeartPulseLine,
  RiStethoscopeLine,
  RiTeamLine,
  RiCupLine,
} from 'react-icons/ri'

const stats = [
  { icon: RiUserHeartLine, value: '2,50,000+', label: 'Happy Patients' },
  { icon: RiTeamLine, value: '150+', label: 'Expert Doctors' },
  { icon: RiHospitalLine, value: '500+', label: 'Hospital Beds' },
  { icon: RiAwardLine, value: '25+', label: 'Years of Excellence' },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-accent/20 to-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

        {/* Mobile layout: stacked */}
        <div className="lg:hidden">
          {/* Mobile image — full width banner */}
          <div className="relative w-full h-56 sm:h-72">
            <img
              src={heroHospital}
              alt="Sunshine Hospitals — World-class healthcare facility"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/60" />
          </div>
          {/* Mobile text */}
          <div className="px-4 py-8">
            <Badge className="mb-4 text-xs">NABH Accredited Hospital</Badge>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
              Your Health, <span className="text-primary">Our Priority</span>
            </h1>
            <p className="text-muted-foreground text-base mb-6 leading-relaxed">
              Sunshine Hospitals delivers world-class, compassionate healthcare across 20+ specialties. 
              Expert doctors, advanced technology, and a patient-first approach — all under one roof.
            </p>
            <div className="flex flex-col gap-3 mb-6">
              <Button size="lg" onClick={() => navigate('/appointment')}>
                Book Appointment
                <RiArrowRightLine className="h-4 w-4 ml-1" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/emergency')}>
                <RiPhoneLine className="h-4 w-4 mr-1" />
                Emergency: 1800-123-4999
              </Button>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><RiShieldCheckLine className="h-4 w-4 text-primary" /> NABH Accredited</span>
              <span className="flex items-center gap-1.5"><RiHeartPulseLine className="h-4 w-4 text-primary" /> 24/7 Emergency</span>
              <span className="flex items-center gap-1.5"><RiStethoscopeLine className="h-4 w-4 text-primary" /> 150+ Specialists</span>
            </div>
          </div>
        </div>

        {/* Desktop layout: side-by-side */}
        <div className="hidden lg:flex min-h-[90vh] items-stretch">
          <div className="container mx-auto px-4 py-16 flex items-center w-full">
            <div className="grid lg:grid-cols-2 gap-0 items-center w-full">
              {/* Left: Text */}
              <div className="py-8 pr-8">
                <Badge className="mb-4 text-xs">NABH Accredited Hospital</Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                  Your Health, <br />
                  <span className="text-primary">Our Priority</span>
                </h1>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  Sunshine Hospitals delivers world-class, compassionate healthcare across 20+ specialties. 
                  Expert doctors, advanced technology, and a patient-first approach — all under one roof.
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  <Button size="lg" onClick={() => navigate('/appointment')}>
                    Book Appointment
                    <RiArrowRightLine className="h-4 w-4 ml-1" />
                  </Button>
                  <Button size="lg" variant="outline" onClick={() => navigate('/emergency')}>
                    <RiPhoneLine className="h-4 w-4 mr-1" />
                    Emergency: 1800-123-4999
                  </Button>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><RiShieldCheckLine className="h-4 w-4 text-primary" /> NABH Accredited</span>
                  <span className="flex items-center gap-1.5"><RiHeartPulseLine className="h-4 w-4 text-primary" /> 24/7 Emergency</span>
                  <span className="flex items-center gap-1.5"><RiStethoscopeLine className="h-4 w-4 text-primary" /> 150+ Specialists</span>
                </div>
              </div>
            </div>
          </div>
          {/* Right: Hero Image — edge-to-edge, full height */}
          <div className="absolute right-0 top-0 w-1/2 h-full">
            <img
              src={heroHospital}
              alt="Sunshine Hospitals — World-class healthcare facility"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center mb-2">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Our Specialties"
            title="Departments & Services"
            description="We offer comprehensive healthcare across all major medical specialties, staffed by India's finest doctors and equipped with the latest technology."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {departments.map((dept) => (
              <DepartmentCard key={dept.id} department={dept} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                label="Why Sunshine"
                title="Committed to Your Health & Well-being"
                description="We combine medical excellence with compassionate care. Here's what makes Sunshine Hospitals the trusted choice of over 2.5 lakh patients."
                align="left"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: RiShieldCheckLine, title: 'NABH Accredited', desc: 'Meeting the highest national quality and safety standards.' },
                  { icon: RiTeamLine, title: '150+ Specialists', desc: 'India\'s finest doctors across all major specialties.' },
                  { icon: RiHeartPulseLine, title: '24/7 Emergency', desc: 'Round-the-clock emergency care with rapid response teams.' },
                  { icon: RiCupLine, title: 'Patient-First', desc: 'Every decision starts with your comfort and well-being.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-3 p-4 rounded-lg bg-background border border-border">
                    <item.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm text-foreground">{item.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src={bedsImage}
                alt="Sunshine Hospitals — State-of-the-Art Facility"
                className="w-full h-full object-cover min-h-64"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Our Team"
            title="Meet Our Expert Doctors"
            description="Our team of over 150 experienced specialists brings world-class medical expertise to every patient interaction."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {doctors.slice(0, 4).map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" onClick={() => navigate('/doctors')}>
              View All Doctors <RiArrowRightLine className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Patient Stories"
            title="What Our Patients Say"
            description="Real experiences from real patients. Discover why thousands trust Sunshine Hospitals with their health."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" onClick={() => navigate('/testimonials')}>
              Read More Stories <RiArrowRightLine className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Health Tips"
            title="Latest from Our Experts"
            description="Stay informed with expert health articles, tips, and medical insights from our specialist doctors."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" onClick={() => navigate('/blog')}>
              View All Articles <RiArrowRightLine className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Take Charge of Your Health?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book an appointment with one of our specialists today or call our 24/7 helpline for immediate assistance.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90"
              onClick={() => navigate('/appointment')}
            >
              Book Appointment
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <a href="tel:18001234567">
                <RiPhoneLine className="h-4 w-4 mr-1" />
                Call 1800-123-4567
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
