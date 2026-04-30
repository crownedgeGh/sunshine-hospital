import SectionHeader from '@/components/shared/SectionHeader'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { faqs } from '@/data/faqs'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

export default function FAQPage() {
  const navigate = useNavigate()
  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeader
          label="FAQs"
          title="Frequently Asked Questions"
          description="Find quick answers to common questions about appointments, treatments, billing, and our facilities."
        />

        <div className="max-w-3xl mx-auto space-y-8">
          {faqs.map((group) => (
            <div key={group.category}>
              <h2 className="text-lg font-bold text-foreground mb-3 px-1">{group.category}</h2>
              <Accordion type="single" collapsible className="border border-border rounded-lg overflow-hidden">
                {group.questions.map((q) => (
                  <AccordionItem key={q.id} value={q.id} className="last:border-0">
                    <AccordionTrigger className="px-4 text-left text-sm font-medium text-foreground hover:no-underline hover:text-primary">
                      {q.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-4 text-muted-foreground text-sm leading-relaxed">
                      {q.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Still have questions? We're here to help.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button onClick={() => navigate('/contact')}>Contact Us</Button>
            <Button variant="outline" asChild>
              <a href="tel:18001234567">Call 1800-123-4567</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
