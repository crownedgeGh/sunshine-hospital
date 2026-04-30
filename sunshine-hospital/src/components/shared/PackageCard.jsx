import { useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { RiCheckLine } from 'react-icons/ri'

export default function PackageCard({ pkg }) {
  const navigate = useNavigate()
  const discount = Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)

  return (
    <Card className={`flex flex-col hover:shadow-lg transition-all duration-300 ${pkg.popular ? 'border-primary' : 'hover:border-primary/50'}`}>
      <CardContent className="p-6 flex flex-col flex-1">
        {pkg.popular && (
          <Badge className="self-start mb-3">Most Popular</Badge>
        )}
        <h3 className="text-lg font-bold text-foreground mb-1">{pkg.name}</h3>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{pkg.description}</p>

        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-3xl font-bold text-primary">₹{pkg.price.toLocaleString('en-IN')}</span>
          <span className="text-muted-foreground line-through text-sm">₹{pkg.originalPrice.toLocaleString('en-IN')}</span>
        </div>
        <p className="text-xs text-green-500 font-medium mb-4">Save {discount}%</p>

        <div className="text-xs text-muted-foreground space-y-1 mb-4">
          <p><span className="font-medium text-foreground">Duration:</span> {pkg.duration}</p>
          <p><span className="font-medium text-foreground">Reports:</span> {pkg.reportTime}</p>
          <p><span className="font-medium text-foreground">For:</span> {pkg.forWhom}</p>
        </div>

        <ul className="space-y-1.5 mb-6 flex-1">
          {pkg.tests.slice(0, 5).map((test) => (
            <li key={test} className="flex items-start gap-2 text-xs text-muted-foreground">
              <RiCheckLine className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
              <span>{test}</span>
            </li>
          ))}
          {pkg.tests.length > 5 && (
            <li className="text-xs text-primary font-medium pl-5">+{pkg.tests.length - 5} more tests</li>
          )}
        </ul>

        <Button
          className="w-full mt-auto"
          variant={pkg.popular ? 'default' : 'outline'}
          onClick={() => navigate('/appointment')}
        >
          Book This Package
        </Button>
      </CardContent>
    </Card>
  )
}
