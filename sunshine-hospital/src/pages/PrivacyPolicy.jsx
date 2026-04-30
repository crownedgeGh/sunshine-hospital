import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function PrivacyPolicyPage() {
  const navigate = useNavigate()
  return (
    <div className="py-16 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground text-sm mb-8">Last updated: October 2024</p>

        <div className="prose-like space-y-6 text-muted-foreground text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">1. Introduction</h2>
            <p>Sunshine Hospitals ("we", "our", "us") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">2. Information We Collect</h2>
            <p>We may collect personal information that you voluntarily provide when booking appointments, contacting us, or using our patient portal. This includes name, contact details, medical history, and payment information.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">3. How We Use Your Information</h2>
            <p>We use the information we collect to provide, operate, and maintain our services; process appointments and payments; send administrative communications; and comply with legal obligations.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">4. Data Security</h2>
            <p>We implement industry-standard security measures to protect your personal information. All health data is stored in compliance with applicable Indian healthcare regulations and data protection laws.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">5. Third-Party Sharing</h2>
            <p>We do not sell or rent your personal information. We may share information with trusted service providers who assist us in operating our services, subject to strict confidentiality agreements.</p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-foreground mb-2">6. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:privacy@sunshinehospitals.in" className="text-primary hover:underline">privacy@sunshinehospitals.in</a>.</p>
          </section>
        </div>

        <Button className="mt-8" variant="outline" onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    </div>
  )
}
