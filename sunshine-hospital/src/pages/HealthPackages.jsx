import SectionHeader from '@/components/shared/SectionHeader'
import PackageCard from '@/components/shared/PackageCard'
import { packages } from '@/data/packages'
import { Card, CardContent } from '@/components/ui/card'
import { RiCheckLine, RiPhoneLine, RiTimeLine } from 'react-icons/ri'

export default function HealthPackagesPage() {
  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-background via-accent/20 to-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Health Packages"
            title="Preventive Health Checkup Packages"
            description="Invest in your health with our comprehensive screening packages. Early detection saves lives. Choose a package designed for your age, gender, and health goals."
          />

          {/* Package Benefits */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto mb-12">
            {[
              { icon: RiCheckLine, text: 'NABL Accredited Lab' },
              { icon: RiTimeLine, text: 'Same Day Reports' },
              { icon: RiPhoneLine, text: 'Doctor Consultation Included' },
              { icon: RiCheckLine, text: 'Free Home Sample Collection' },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-md p-2.5 bg-card">
                <b.icon className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{b.text}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          {/* Note */}
          <Card className="mt-10 max-w-2xl mx-auto border-primary/30">
            <CardContent className="p-5 text-center">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Note:</span> All packages include a free physician consultation. 
                Prices are inclusive of all tests listed. Additional tests can be added at standard rates. 
                Call <a href="tel:18001234567" className="text-primary hover:underline">1800-123-4567</a> for corporate or group bookings.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
