import Link from "next/link"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">Business OS</Link>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">← Home</Link>
        </div>
      </header>
      <main className="container py-20 max-w-3xl">
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p><strong className="text-foreground">Last Updated:</strong> January 1, 2024</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">1. Acceptance of Terms</h2>
          <p>By accessing or using Business OS, you agree to be bound by these Terms of Service. If you do not agree, please do not use the service.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">2. Description of Service</h2>
          <p>Business OS provides a business management platform including CRM, invoicing, payments, project management, and team collaboration tools.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">3. Account Registration</h2>
          <p>You must provide accurate information when creating an account. You are responsible for maintaining the security of your account credentials.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">4. Acceptable Use</h2>
          <p>You agree not to use the service for any unlawful purpose, to upload malicious content, or to attempt to gain unauthorized access to other accounts or systems.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">5. Data Ownership</h2>
          <p>You retain ownership of all data you upload to Business OS. We claim no ownership over your business data.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">6. Payment & Billing</h2>
          <p>Paid plans are billed as described on our pricing page. Refunds are handled on a case-by-case basis.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">7. Limitation of Liability</h2>
          <p>Business OS is provided &ldquo;as is.&rdquo; We are not liable for any indirect, incidental, or consequential damages arising from use of the service.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">8. Termination</h2>
          <p>We may terminate or suspend accounts that violate these terms. You may delete your account at any time.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">9. Contact</h2>
          <p>For questions about these terms, contact legal@businessos.app</p>
        </div>
      </main>
    </div>
  )
}
