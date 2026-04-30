import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function TermsOfServicePage() {
  const navigate = useNavigate()
  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">Terms of Service</h1>
        <p className="text-muted-foreground text-sm mb-8">Last updated: October 2024</p>

        <div className="space-y-6 text-muted-foreground text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">1. Acceptance of Terms</h2>
            <p>By accessing or using the Sunshine Hospitals website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">2. Medical Information Disclaimer</h2>
            <p>The health information provided on this website is for general informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for medical advice.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">3. Appointments & Cancellations</h2>
            <p>Appointments booked through our website are subject to confirmation by our staff. Cancellations must be made at least 24 hours in advance. We reserve the right to reschedule appointments due to unforeseen circumstances.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">4. Patient Portal</h2>
            <p>Access to the Patient Portal is restricted to registered patients. You are responsible for maintaining the confidentiality of your login credentials. Unauthorized access attempts are strictly prohibited.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">5. Intellectual Property</h2>
            <p>All content on this website, including text, graphics, logos, and images, is the property of Sunshine Hospitals and is protected by applicable intellectual property laws.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">6. Governing Law</h2>
            <p>These Terms shall be governed by the laws of India. Any disputes arising shall be subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">7. Contact</h2>
            <p>For questions about these Terms, contact us at <a href="mailto:legal@sunshinehospitals.in" className="text-primary hover:underline">legal@sunshinehospitals.in</a>.</p>
          </section>
        </div>

        <Button className="mt-8" variant="outline" onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    </div>
  )
}
