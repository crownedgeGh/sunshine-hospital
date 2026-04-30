import { useNavigate } from 'react-router-dom'
import SectionHeader from '@/components/shared/SectionHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  RiHospitalLine,
  RiShieldCheckLine,
  RiAwardLine,
  RiTeamLine,
  RiHeartPulseLine,
  RiArrowRightLine,
  RiMedalLine,
  RiGlobalLine,
} from 'react-icons/ri'

const values = [
  { icon: RiHeartPulseLine, title: 'Compassion', desc: 'We treat every patient with empathy, dignity, and respect.' },
  { icon: RiShieldCheckLine, title: 'Excellence', desc: 'Uncompromising quality in every clinical and service interaction.' },
  { icon: RiTeamLine, title: 'Teamwork', desc: 'Collaborative multidisciplinary care for the best outcomes.' },
  { icon: RiGlobalLine, title: 'Innovation', desc: 'Leveraging the latest medical science and technology.' },
  { icon: RiAwardLine, title: 'Integrity', desc: 'Transparent, ethical, and honest in everything we do.' },
  { icon: RiMedalLine, title: 'Patient First', desc: 'Every decision begins and ends with the patient\'s well-being.' },
]

const milestones = [
  { year: '1999', event: 'Founded in Bangalore with 50 beds and a vision for accessible healthcare.' },
  { year: '2004', event: 'Achieved NABH accreditation, becoming a benchmark for quality in South India.' },
  { year: '2008', event: 'Expanded to 250 beds and launched the first Cardiac Catheterization Lab.' },
  { year: '2012', event: 'Opened the dedicated Cancer Care Centre with advanced radiation therapy.' },
  { year: '2016', event: 'Reached the milestone of 1 lakh surgeries performed successfully.' },
  { year: '2020', event: 'Launched the Patient Portal and telemedicine services for remote care.' },
  { year: '2024', event: 'Expanded to 500+ beds with new towers for Orthopedics and Mother & Child care.' },
]

export default function AboutPage() {
  const navigate = useNavigate()
  return (
    <div>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-background via-accent/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-3 px-3 py-1 rounded-full bg-accent">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
              25 Years of Healing, <br />
              <span className="text-primary">A Lifetime of Trust</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Since 1999, Sunshine Hospitals has been a beacon of hope and healing for patients across India and beyond. 
              Our mission is simple: to deliver world-class, compassionate healthcare that transforms lives.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Button onClick={() => navigate('/appointment')}>
                Book Appointment <RiArrowRightLine className="h-4 w-4 ml-1" />
              </Button>
              <Button variant="outline" onClick={() => navigate('/doctors')}>Meet Our Team</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent mb-4">
                  <RiHeartPulseLine className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To provide affordable, accessible, and high-quality healthcare to every patient — treating them not just as a case, 
                  but as a human being deserving of the best possible care. We combine advanced medical science with genuine human compassion.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent mb-4">
                  <RiAwardLine className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be recognized as India's most trusted and patient-centric hospital network — setting the benchmark for 
                  clinical excellence, healthcare innovation, and the highest standards of ethical practice across all our specialties.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader label="What We Stand For" title="Our Core Values" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v) => (
              <Card key={v.title} className="hover:border-primary/50 transition-colors">
                <CardContent className="p-6 flex gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent shrink-0">
                    <v.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{v.title}</h4>
                    <p className="text-sm text-muted-foreground">{v.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <SectionHeader label="Our Journey" title="25 Years of Milestones" />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-6 pl-12 relative">
                  <div className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-primary font-bold text-lg">{m.year}</p>
                    <p className="text-muted-foreground text-sm mt-1">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader label="Quality Assurance" title="Accreditations & Awards" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['NABH Accredited', 'ISO 9001:2015', 'JCI Standards', 'NABL Lab'].map((acc) => (
              <Card key={acc} className="text-center hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <RiMedalLine className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-semibold text-sm text-foreground">{acc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Family of Healing</h2>
          <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
            Experience healthcare the way it should be — expert, compassionate, and patient-first.
          </p>
          <Button
            className="bg-background text-foreground hover:bg-background/90"
            size="lg"
            onClick={() => navigate('/appointment')}
          >
            Book Your Appointment
          </Button>
        </div>
      </section>
    </div>
  )
}
