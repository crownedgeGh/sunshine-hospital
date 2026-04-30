import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  RiAlertLine,
  RiPhoneLine,
  RiFirstAidKitLine,
  RiHospitalLine,
  RiHeartPulseLine,
  RiBrainLine,
  RiArrowRightLine,
} from 'react-icons/ri'

const emergencyServices = [
  { icon: RiHeartPulseLine, title: 'Cardiac Emergency', desc: 'Dedicated cardiac emergency team available round-the-clock for heart attacks and arrhythmias.' },
  { icon: RiBrainLine, title: 'Stroke Response', desc: 'Certified stroke center with clot-busting therapy available within the golden hour.' },
  { icon: RiFirstAidKitLine, title: 'Trauma Care', desc: 'Level 1 trauma center with advanced life support and dedicated trauma surgeons.' },
  { icon: RiHospitalLine, title: 'Pediatric Emergency', desc: 'Specialized pediatric emergency unit staffed by trained pediatric intensivists.' },
  { icon: RiAlertLine, title: 'Toxicology', desc: 'Poison control and toxicology services for accidental ingestion and overdose cases.' },
  { icon: RiPhoneLine, title: 'Ambulance Service', desc: 'GPS-tracked, fully equipped ambulances with trained paramedics ready 24/7.' },
]

export default function EmergencyPage() {
  const navigate = useNavigate()
  return (
    <div>
      <section className="py-16 bg-destructive/10 border-b border-destructive/20">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="destructive" className="mb-4 text-sm px-4 py-1.5">
            <RiAlertLine className="h-4 w-4 mr-1.5" />
            24/7 Emergency Services
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Emergency? Call Us <span className="text-destructive">Immediately</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Our emergency team is on standby 24 hours a day, 7 days a week. Every second counts — don't wait.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:18001234999">
              <Button size="lg" variant="destructive">
                <RiPhoneLine className="h-5 w-5 mr-2" />
                Call 1800-123-4999
              </Button>
            </a>
            <a href="tel:112">
              <Button size="lg" variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                National Emergency: 112
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Our Emergency Services</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">We handle all types of medical emergencies with speed, precision, and advanced technology.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {emergencyServices.map((svc) => (
              <Card key={svc.title} className="hover:border-destructive/40 transition-colors">
                <CardContent className="p-6 flex gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10 shrink-0">
                    <svc.icon className="h-6 w-6 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{svc.title}</h3>
                    <p className="text-sm text-muted-foreground">{svc.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-4xl font-bold text-destructive mb-1">{'<'} 5 min</p>
              <p className="text-sm text-muted-foreground">Average Emergency Response Time</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-destructive mb-1">15+</p>
              <p className="text-sm text-muted-foreground">Dedicated Emergency Beds</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-destructive mb-1">24/7</p>
              <p className="text-sm text-muted-foreground">Specialist Availability</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-foreground mb-3">Not an Emergency?</h2>
          <p className="text-muted-foreground mb-5">Book a regular appointment with one of our specialists.</p>
          <Button onClick={() => navigate('/appointment')}>
            Book Appointment <RiArrowRightLine className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </section>
    </div>
  )
}
