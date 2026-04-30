import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import SectionHeader from '@/components/shared/SectionHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Card, CardContent } from '@/components/ui/card'
import { RiPhoneLine, RiMailLine, RiMapPinLine, RiTimeLine } from 'react-icons/ri'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number').or(z.literal('')),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Please enter a detailed message').max(1000),
})

const contactInfo = [
  {
    icon: RiPhoneLine,
    title: 'Phone',
    lines: ['1800-123-4567 (Toll Free)', 'Emergency: 1800-123-4999'],
    href: 'tel:18001234567',
  },
  {
    icon: RiMailLine,
    title: 'Email',
    lines: ['info@sunshinehospitals.in', 'appointments@sunshinehospitals.in'],
    href: 'mailto:info@sunshinehospitals.in',
  },
  {
    icon: RiMapPinLine,
    title: 'Address',
    lines: ['42, MG Road, Bangalore – 560001', 'Karnataka, India'],
    href: null,
  },
  {
    icon: RiTimeLine,
    title: 'OPD Hours',
    lines: ['Mon – Sat: 9:00 AM – 5:00 PM', 'Emergency: 24/7'],
    href: null,
  },
]

export default function ContactPage() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', phone: '', subject: '', message: '' },
  })

  function onSubmit(data) {
    toast.success('Message sent!', {
      description: "Thank you for reaching out. Our team will respond within 24 hours.",
    })
    form.reset()
  }

  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-background via-accent/20 to-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Get in Touch"
            title="Contact Us"
            description="Have a question? We're here to help. Reach out via phone, email, or the form below."
          />

          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <Card key={item.title} className="hover:border-primary/50 transition-colors">
                  <CardContent className="p-4 flex gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent shrink-0">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">{item.title}</p>
                      {item.lines.map((line, i) => (
                        <p key={i} className="text-xs text-muted-foreground">{line}</p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Map placeholder */}
              <div className="rounded-lg overflow-hidden border border-border aspect-video bg-muted flex items-center justify-center text-center">
                <div>
                  <RiMapPinLine className="h-10 w-10 text-primary mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">42, MG Road, Bangalore</p>
                  <a
                    href="https://maps.google.com/?q=MG+Road+Bangalore"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-primary hover:underline mt-1 block"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl><Input placeholder="Your name" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email *</FormLabel>
                              <FormControl><Input placeholder="your@email.com" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mobile Number</FormLabel>
                              <FormControl><Input placeholder="10-digit number (optional)" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Subject *</FormLabel>
                              <FormControl><Input placeholder="What is your query about?" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message *</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Please describe your query in detail..." rows={5} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full" size="lg">Send Message</Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
