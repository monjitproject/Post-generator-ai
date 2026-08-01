export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 py-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
        <p className="text-muted-foreground">
          Last updated: August 2026
        </p>
      </div>

      <div className="space-y-6 prose prose-invert max-w-none">
        <section>
          <h2 className="text-2xl font-bold mb-3">1. Introduction</h2>
          <p>
            Post Generator AI ("Company," "we," "us," or "our") operates the Post Generator AI website and mobile application (collectively, the "Service"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
          </p>
          <p>
            Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our Service. By accessing and using Post Generator AI, you acknowledge that you have read, understood, and agree to be bound by this entire Privacy Policy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">2. Information We Collect</h2>
          <h3 className="text-lg font-semibold mt-4">Personal Data You Provide</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Account registration information (name, email, password)</li>
            <li>Profile information (username, bio, profile picture)</li>
            <li>Content you create and generate using our Service</li>
            <li>Communication data when you contact us</li>
            <li>Payment information (processed securely through third-party providers)</li>
          </ul>

          <h3 className="text-lg font-semibold mt-4">Automatically Collected Information</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Device information (browser type, IP address, device type)</li>
            <li>Usage data (features used, content generated, timestamps)</li>
            <li>Analytics data through Google Analytics and similar tools</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">3. How We Use Your Information</h2>
          <p>We use the information we collect for various purposes, including:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Providing and improving our Service</li>
            <li>Processing transactions and sending related information</li>
            <li>Sending promotional communications (with your consent)</li>
            <li>Responding to your inquiries and customer support requests</li>
            <li>Monitoring and analyzing trends and usage patterns</li>
            <li>Detecting and preventing fraud and security incidents</li>
            <li>Personalizing your experience</li>
            <li>Complying with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">4. Third-Party AI Providers</h2>
          <p>
            Post Generator AI uses third-party AI providers to generate content:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Anthropic (Claude):</strong> Processes text generation requests. Your prompts and generated content are subject to Anthropic's Privacy Policy.</li>
            <li><strong>OpenAI (GPT & DALL·E):</strong> Processes text and image generation requests. Your prompts and generated images are subject to OpenAI's Privacy Policy.</li>
          </ul>
          <p>
            Content you submit to these providers may be used according to their respective privacy policies and terms of service. We encourage you to review their policies directly.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">5. Data Retention</h2>
          <p>
            We retain your personal data for as long as your account is active or as needed to provide our Service. You can request deletion of your account and associated data at any time, subject to legal and contractual retention requirements.
          </p>
          <p>
            Generated content is retained in your account until you choose to delete it. Backups may be retained for a limited period for system recovery purposes.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">6. Your Privacy Rights (GDPR & CCPA)</h2>
          <p>
            Depending on your location, you may have certain rights regarding your personal data:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Right to access your personal data</li>
            <li>Right to correct inaccurate data</li>
            <li>Right to request deletion of your data</li>
            <li>Right to opt-out of data processing for marketing</li>
            <li>Right to data portability</li>
            <li>Right to withdraw consent</li>
          </ul>
          <p>
            To exercise these rights, please contact us at privacy@postgeneratorai.com.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">7. Security</h2>
          <p>
            We implement comprehensive security measures to protect your data, including:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>End-to-end encryption for sensitive data</li>
            <li>Secure password hashing</li>
            <li>Regular security audits and penetration testing</li>
            <li>Restricted access to personal data</li>
            <li>Secure API connections with third-party providers</li>
          </ul>
          <p>
            While we strive to protect your information, no system is completely secure. We encourage you to use strong passwords and enable two-factor authentication.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">8. Cookies and Tracking</h2>
          <p>
            We use cookies and similar technologies to enhance your experience:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>Essential cookies for website functionality</li>
            <li>Analytics cookies to understand usage patterns</li>
            <li>Marketing cookies (with your consent)</li>
          </ul>
          <p>
            You can control cookie preferences through your browser settings or our cookie management tool.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">9. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:
          </p>
          <p>
            Email: privacy@postgeneratorai.com
          </p>
        </section>
      </div>
    </div>
  )
}
