import { useState } from 'react'
import SectionHeader from '@/components/shared/SectionHeader'
import DoctorCard from '@/components/shared/DoctorCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { doctors } from '@/data/doctors'
import { departments } from '@/data/departments'
import { RiSearchLine } from 'react-icons/ri'

export default function DoctorsPage() {
  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('all')

  const filtered = doctors.filter((d) => {
    const matchesDept = dept === 'all' || d.department === dept
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase())
    return matchesDept && matchesSearch
  })

  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-background via-accent/20 to-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Our Specialists"
            title="Meet Our Expert Doctors"
            description="Over 150 experienced doctors spanning 20+ specialties. Find the right specialist for your healthcare needs."
          />
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-10">
            <div className="relative flex-1">
              <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or specialty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            <Button
              variant={dept === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setDept('all')}
            >
              All
            </Button>
            {departments.map((d) => (
              <Button
                key={d.id}
                variant={dept === d.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDept(d.id)}
              >
                {d.name}
              </Button>
            ))}
          </div>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((doc) => (
                <DoctorCard key={doc.id} doctor={doc} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-muted-foreground">
              <RiSearchLine className="h-10 w-10 mx-auto mb-3 opacity-50" />
              <p>No doctors found. Try a different search or department.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
