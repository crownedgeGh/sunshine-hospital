import { useParams, useNavigate, Link } from 'react-router-dom'
import { departments } from '@/data/departments'
import { doctors } from '@/data/doctors'
import DoctorCard from '@/components/shared/DoctorCard'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  RiArrowLeftLine,
  RiCheckLine,
  RiHotelBedLine,
  RiHeartPulseLine,
  RiBodyScanLine,
  RiBrainLine,
  RiMicroscopeLine,
  RiUserHeartLine,
  RiStethoscopeLine,
  RiAlertLine,
} from 'react-icons/ri'

const iconMap = {
  RiHeartPulseLine,
  RiBodyScanLine,
  RiBrainLine,
  RiMicroscopeLine,
  RiUserHeartLine,
  RiStethoscopeLine,
  RiAlertLine,
}

export default function DepartmentDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dept = departments.find((d) => d.id === id)

  if (!dept) {
    return (
      <div className="py-32 text-center">
        <p className="text-muted-foreground text-lg">Department not found.</p>
        <Button className="mt-4" onClick={() => navigate('/departments')}>Back to Departments</Button>
      </div>
    )
  }

  const Icon = iconMap[dept.icon] || RiHeartPulseLine
  const deptDoctors = doctors.filter((d) => dept.doctors.includes(d.id))

  return (
    <div>
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-background via-accent/20 to-background">
        <div className="container mx-auto px-4">
          <Button variant="ghost" className="mb-6 -ml-2" onClick={() => navigate('/departments')}>
            <RiArrowLeftLine className="h-4 w-4 mr-1" /> Back to Departments
          </Button>
          <div className="flex items-start gap-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent shrink-0">
              <Icon className={`h-8 w-8 ${dept.color || 'text-primary'}`} />
            </div>
            <div>
              <Badge variant="outline" className="mb-2">Department</Badge>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
                {dept.name}
              </h1>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{dept.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services + Stats */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Services */}
            <div className="md:col-span-2">
              <h2 className="text-xl font-bold text-foreground mb-4">Services Offered</h2>
              <div className="grid sm:grid-cols-2 gap-2">
                {dept.services.map((svc) => (
                  <div key={svc} className="flex items-center gap-2 text-sm text-muted-foreground py-2 px-3 rounded-md bg-background border border-border">
                    <RiCheckLine className="h-4 w-4 text-primary shrink-0" />
                    <span>{svc}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Quick stats */}
            <div className="space-y-4">
              <Card>
                <CardContent className="p-5 text-center">
                  <RiHotelBedLine className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{dept.beds}</p>
                  <p className="text-sm text-muted-foreground">Dedicated Beds</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5 text-center">
                  <Icon className={`h-8 w-8 ${dept.color || 'text-primary'} mx-auto mb-2`} />
                  <p className="text-2xl font-bold text-foreground">{deptDoctors.length}+</p>
                  <p className="text-sm text-muted-foreground">Specialist Doctors</p>
                </CardContent>
              </Card>
              <Button className="w-full" onClick={() => navigate('/appointment')}>
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors */}
      {deptDoctors.length > 0 && (
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-xl font-bold text-foreground mb-6">Our {dept.name} Specialists</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {deptDoctors.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
