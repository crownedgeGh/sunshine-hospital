import SectionHeader from '@/components/shared/SectionHeader'
import TestimonialCard from '@/components/shared/TestimonialCard'
import { testimonials } from '@/data/testimonials'
import { departments } from '@/data/departments'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function TestimonialsPage() {
  const [filter, setFilter] = useState('All')

  const categories = ['All', ...Array.from(new Set(testimonials.map((t) => t.department)))]
  const filtered = filter === 'All' ? testimonials : testimonials.filter((t) => t.department === filter)

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeader
          label="Patient Stories"
          title="What Our Patients Say"
          description="Real stories from real patients. Thousands of families trust Sunshine Hospitals for their most important health needs."
        />

        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </div>
  )
}
