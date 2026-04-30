import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import SectionHeader from '@/components/shared/SectionHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { doctors } from '@/data/doctors'
import { departments } from '@/data/departments'
import { RiCalendarLine, RiPhoneLine, RiTimeLine } from 'react-icons/ri'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  email: z.string().email('Enter a valid email').or(z.literal('')),
  department: z.string().min(1, 'Please select a department'),
  doctor: z.string().optional(),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time slot'),
  reason: z.string().min(5, 'Please briefly describe the reason for your visit').max(500),
})

const timeSlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM']

export default function AppointmentPage() {
  const [searchParams] = useSearchParams()
  const preselectedDoctorId = searchParams.get('doctor')

  const preselectedDoctor = preselectedDoctorId
    ? doctors.find((d) => String(d.id) === preselectedDoctorId)
    : null

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      department: preselectedDoctor ? preselectedDoctor.department : '',
      doctor: preselectedDoctorId || '',
      date: '',
      time: '',
      reason: '',
    },
  })

  const selectedDept = form.watch('department')
  const deptDoctors = selectedDept ? doctors.filter((d) => d.department === selectedDept) : []

  // get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0]

  function onSubmit(data) {
    toast.success('Appointment booked!', {
      description: `We'll confirm your appointment on ${data.date} at ${data.time}. Expect a call on ${data.phone}.`,
    })
    form.reset()
  }

  return (
    <div>
      <section className="py-16 bg-gradient-to-br from-background via-accent/20 to-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            label="Book Appointment"
            title="Schedule Your Visit"
            description="Fill in your details below and our team will confirm your appointment. For emergencies, please call 1800-123-4999."
          />

          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="Your full name" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mobile Number *</FormLabel>
                              <FormControl>
                                <Input placeholder="10-digit mobile number" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="your@email.com (optional)" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="department"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Department *</FormLabel>
                              <Select onValueChange={(val) => { field.onChange(val); form.setValue('doctor', '') }} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select department" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {departments.map((d) => (
                                    <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="doctor"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Doctor</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value} disabled={!selectedDept}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder={selectedDept ? 'Select doctor' : 'Select department first'} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {deptDoctors.map((d) => (
                                    <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="date"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Date *</FormLabel>
                              <FormControl>
                                <Input type="date" min={today} {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="time"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Time *</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select time slot" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {timeSlots.map((t) => (
                                    <SelectItem key={t} value={t}>{t}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="reason"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Reason for Visit *</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Briefly describe your symptoms or reason for the appointment..." rows={3} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" className="w-full" size="lg">
                        Confirm Appointment
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-foreground mb-3">Appointment Info</h3>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex gap-2">
                      <RiCalendarLine className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>Appointments available Monday – Saturday</span>
                    </div>
                    <div className="flex gap-2">
                      <RiTimeLine className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>OPD hours: 9:00 AM – 5:00 PM</span>
                    </div>
                    <div className="flex gap-2">
                      <RiPhoneLine className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>Confirmation call within 2 hours</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-destructive">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-foreground mb-1">Emergency?</h3>
                  <p className="text-sm text-muted-foreground mb-3">For medical emergencies, please call immediately.</p>
                  <a href="tel:18001234999">
                    <Button variant="destructive" className="w-full">
                      <RiPhoneLine className="h-4 w-4 mr-1" />
                      1800-123-4999
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
