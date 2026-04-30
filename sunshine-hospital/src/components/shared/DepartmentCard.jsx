import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import {
  RiHeartPulseLine,
  RiBodyScanLine,
  RiBrainLine,
  RiMicroscopeLine,
  RiUserHeartLine,
  RiStethoscopeLine,
  RiAlertLine,
  RiArrowRightLine,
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

export default function DepartmentCard({ department }) {
  const Icon = iconMap[department.icon] || RiHeartPulseLine
  return (
    <Link to={`/departments/${department.id}`}>
      <Card className="group hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 h-full">
        <CardContent className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent shrink-0 group-hover:bg-primary/10 transition-colors">
              <Icon className={`h-6 w-6 ${department.color || 'text-primary'}`} />
            </div>
            <h3 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors">
              {department.name}
            </h3>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed flex-1">{department.shortDesc}</p>
          <div className="flex items-center gap-1 mt-4 text-primary text-sm font-medium">
            <span>Learn More</span>
            <RiArrowRightLine className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
