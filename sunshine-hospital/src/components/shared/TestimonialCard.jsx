import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { RiStarFill, RiPlayCircleLine } from 'react-icons/ri'

export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <Card className="hover:border-primary/30 transition-all duration-300 h-full">
      <CardContent className="p-6 flex flex-col h-full">
        {testimonial.isVideo && (
          <div className="flex items-center gap-1.5 mb-3 text-primary">
            <RiPlayCircleLine className="h-4 w-4" />
            <span className="text-xs font-medium">Video Testimonial</span>
          </div>
        )}
        <div className="flex mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <RiStarFill
              key={i}
              className={`h-4 w-4 ${i < testimonial.rating ? 'text-yellow-400' : 'text-muted'}`}
            />
          ))}
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">"{testimonial.text}"</p>
        <div className="flex items-center gap-3 pt-4 border-t border-border mt-auto">
          <Avatar className="h-10 w-10 shrink-0">
            <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">{testimonial.location}</p>
          </div>
          <Badge variant="outline" className="ml-auto text-xs shrink-0">
            {testimonial.department}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
