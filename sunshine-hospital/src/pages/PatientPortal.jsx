import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  RiUserLine,
  RiCalendarLine,
  RiFileTextLine,
  RiMedicineBottleLine,
  RiLogoutBoxLine,
  RiSunLine,
} from 'react-icons/ri'

const loginSchema = z.object({
  patientId: z.string().min(4, 'Enter your Patient ID (e.g. SH-00123)'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

const mockAppointments = [
  { id: 1, doctor: 'Dr. Arjun Mehta', dept: 'Cardiology', date: '2024-12-05', time: '10:00 AM', status: 'Upcoming' },
  { id: 2, doctor: 'Dr. Priya Sharma', dept: 'Neurology', date: '2024-11-20', time: '11:30 AM', status: 'Completed' },
]

const mockReports = [
  { id: 1, name: 'CBC Report', date: '2024-11-20', type: 'Lab Report' },
  { id: 2, name: 'ECG Trace', date: '2024-11-20', type: 'Diagnostic' },
  { id: 3, name: 'Prescription – Dr. Mehta', date: '2024-12-05', type: 'Prescription' },
]

function Dashboard({ onLogout }) {
  return (
    <div className="py-10 bg-background min-h-[80vh]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back, Ravi!</h1>
            <p className="text-muted-foreground text-sm">Patient ID: SH-00123</p>
          </div>
          <Button variant="outline" size="sm" onClick={onLogout}>
            <RiLogoutBoxLine className="h-4 w-4 mr-1" /> Logout
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: RiCalendarLine, label: 'Upcoming Appointments', value: '1' },
            { icon: RiFileTextLine, label: 'Reports Available', value: '3' },
            { icon: RiMedicineBottleLine, label: 'Active Prescriptions', value: '2' },
            { icon: RiUserLine, label: 'Doctors Consulted', value: '2' },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent shrink-0">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="appointments">
          <TabsList className="mb-4">
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>
          <TabsContent value="appointments">
            <div className="space-y-3">
              {mockAppointments.map((appt) => (
                <Card key={appt.id}>
                  <CardContent className="p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground text-sm">{appt.doctor}</p>
                      <p className="text-xs text-muted-foreground">{appt.dept}</p>
                    </div>
                    <div className="text-xs text-muted-foreground text-center">
                      <p>{appt.date}</p>
                      <p>{appt.time}</p>
                    </div>
                    <Badge variant={appt.status === 'Upcoming' ? 'default' : 'secondary'}>
                      {appt.status}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="reports">
            <div className="space-y-3">
              {mockReports.map((r) => (
                <Card key={r.id}>
                  <CardContent className="p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <RiFileTextLine className="h-5 w-5 text-primary shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground text-sm">{r.name}</p>
                        <p className="text-xs text-muted-foreground">{r.type} · {r.date}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Download</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function PatientPortalPage() {
  const [loggedIn, setLoggedIn] = useState(false)
  const navigate = useNavigate()

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { patientId: '', password: '' },
  })

  function onSubmit() {
    toast.success('Logged in successfully!')
    setLoggedIn(true)
  }

  if (loggedIn) {
    return <Dashboard onLogout={() => setLoggedIn(false)} />
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-background via-accent/20 to-background py-16 px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground mx-auto mb-4">
            <RiSunLine className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Patient Portal</h1>
          <p className="text-muted-foreground text-sm mt-1">Access your health records and appointments</p>
        </div>

        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="patientId" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient ID</FormLabel>
                    <FormControl><Input placeholder="e.g. SH-00123" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="password" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl><Input type="password" placeholder="Enter your password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" className="w-full">Login</Button>
              </form>
            </Form>

            <Separator className="my-4" />
            <p className="text-center text-xs text-muted-foreground">
              New patient?{' '}
              <button
                className="text-primary hover:underline"
                onClick={() => navigate('/appointment')}
              >
                Book your first appointment
              </button>
            </p>
            <p className="text-center text-xs text-muted-foreground mt-2">
              Demo: Use any ID + password (6+ chars)
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
