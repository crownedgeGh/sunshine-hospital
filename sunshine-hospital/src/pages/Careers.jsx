import { useState } from 'react'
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
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { careers } from '@/data/careers'
import { RiBriefcaseLine, RiMapPinLine, RiTimeLine, RiFileUploadLine } from 'react-icons/ri'

const applySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  experience: z.string().min(1, 'Please enter your experience'),
  coverLetter: z.string().min(20, 'Please write a brief cover letter (min 20 characters)'),
})

function ApplyDialog({ job, open, onClose }) {
  const form = useForm({
    resolver: zodResolver(applySchema),
    defaultValues: { name: '', email: '', phone: '', experience: '', coverLetter: '' },
  })

  function onSubmit(data) {
    toast.success('Application submitted!', {
      description: `Thank you for applying for ${job.title}. We'll get back to you within 5 business days.`,
    })
    form.reset()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Apply for {job?.title}</DialogTitle>
          <DialogDescription>{job?.department} · {job?.location}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-2">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name *</FormLabel>
                <FormControl><Input placeholder="Your full name" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="grid grid-cols-2 gap-3">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email *</FormLabel>
                  <FormControl><Input placeholder="your@email.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <FormLabel>Mobile *</FormLabel>
                  <FormControl><Input placeholder="10-digit number" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="experience" render={({ field }) => (
              <FormItem>
                <FormLabel>Total Experience *</FormLabel>
                <FormControl><Input placeholder="e.g. 5 years" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="coverLetter" render={({ field }) => (
              <FormItem>
                <FormLabel>Cover Letter / Message *</FormLabel>
                <FormControl>
                  <Textarea placeholder="Tell us why you'd be a great fit..." rows={4} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <div className="flex gap-2 pt-2">
              <Button type="button" variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
              <Button type="submit" className="flex-1">Submit Application</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleApply = (job) => {
    setSelectedJob(job)
    setDialogOpen(true)
  }

  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeader
          label="Join Our Team"
          title="Careers at Sunshine Hospitals"
          description="Be part of a passionate team dedicated to transforming healthcare. We offer a dynamic work environment, continuous learning, and the satisfaction of making a real difference."
        />

        <div className="space-y-4 max-w-4xl mx-auto">
          {careers.map((job) => (
            <Card key={job.id} className="hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-foreground">{job.title}</h3>
                      <Badge>{job.type}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><RiBriefcaseLine className="h-3.5 w-3.5" />{job.department}</span>
                      <span className="flex items-center gap-1"><RiMapPinLine className="h-3.5 w-3.5" />{job.location}</span>
                      <span className="flex items-center gap-1"><RiTimeLine className="h-3.5 w-3.5" />Exp: {job.experience}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{job.description}</p>
                    <div>
                      <p className="text-xs font-semibold text-foreground mb-1">Requirements:</p>
                      <ul className="list-disc list-inside text-xs text-muted-foreground space-y-0.5">
                        {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="sm:shrink-0">
                    <Button onClick={() => handleApply(job)}>
                      <RiFileUploadLine className="h-4 w-4 mr-1" />
                      Apply Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10 text-muted-foreground text-sm">
          <p>Don't see the right role? Email your resume to{' '}
            <a href="mailto:careers@sunshinehospitals.in" className="text-primary hover:underline">
              careers@sunshinehospitals.in
            </a>
          </p>
        </div>
      </div>

      {selectedJob && (
        <ApplyDialog
          job={selectedJob}
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
        />
      )}
    </div>
  )
}
