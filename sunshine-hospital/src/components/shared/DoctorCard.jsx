import { useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { RiStarFill, RiCalendarLine, RiTimeLine } from 'react-icons/ri'

export default function DoctorCard({ doctor }) {
  const navigate = useNavigate()
  const initials = doctor.name
    .split(' ')
    .filter((_, i) => i > 0)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <Card className="hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 flex flex-col">
      <CardContent className="p-5 flex flex-col flex-1">
        <div className="flex items-start gap-4 mb-4">
          <Avatar className="h-16 w-16 shrink-0">
            {doctor.image && <AvatarImage src={doctor.image} alt={doctor.name} className="object-cover" />}
            <AvatarFallback className="text-lg font-semibold bg-primary/10 text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground text-base leading-tight">{doctor.name}</h3>
            <p className="text-primary text-sm mt-0.5">{doctor.specialty}</p>
            <div className="flex items-center gap-1 mt-1">
              <RiStarFill className="h-3.5 w-3.5 text-yellow-400" />
              <span className="text-xs font-medium text-foreground">{doctor.rating}</span>
              <span className="text-xs text-muted-foreground">({doctor.reviews} reviews)</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-4 flex-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <RiTimeLine className="h-3.5 w-3.5 shrink-0" />
            <span>{doctor.experience} experience</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <RiCalendarLine className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            <span>{doctor.availability}</span>
          </div>
          <Badge variant="outline" className="text-xs">
            {doctor.department.charAt(0).toUpperCase() + doctor.department.slice(1)}
          </Badge>
        </div>

        <Button
          size="sm"
          className="w-full mt-auto"
          onClick={() => navigate(`/appointment?doctor=${doctor.id}`)}
        >
          Book Appointment
        </Button>
      </CardContent>
    </Card>
  )
}
