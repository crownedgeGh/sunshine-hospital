import SectionHeader from '@/components/shared/SectionHeader'
import DepartmentCard from '@/components/shared/DepartmentCard'
import { departments } from '@/data/departments'

export default function DepartmentsPage() {
  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeader
          label="Our Departments"
          title="Comprehensive Care Across All Specialties"
          description="From routine checkups to complex surgeries, our departments are equipped with the latest technology and staffed by India's finest specialists."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {departments.map((dept) => (
            <DepartmentCard key={dept.id} department={dept} />
          ))}
        </div>
      </div>
    </div>
  )
}
