import Link from "next/link"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">Business OS</Link>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">← Home</Link>
        </div>
      </header>
      <main className="container py-20 max-w-3xl">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p><strong className="text-foreground">Last Updated:</strong> January 1, 2024</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">1. Information We Collect</h2>
          <p>We collect information you provide directly, including your name, email, business details, and payment information. We also collect usage data to improve our services.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">2. How We Use Your Information</h2>
          <p>We use your information to provide and improve our services, process transactions, send notifications, and ensure platform security.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">3. Data Storage & Security</h2>
          <p>Your data is stored securely using industry-standard encryption. We use Row Level Security to ensure multi-tenant data isolation. We never share your business data with other tenants.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">4. Data Sharing</h2>
          <p>We do not sell your data. We may share data with service providers who assist in operating our platform, under strict confidentiality agreements.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">5. Your Rights</h2>
          <p>You can access, update, or delete your data at any time through your account settings. You may also request data export or account deletion by contacting us.</p>
          <h2 className="text-xl font-semibold text-foreground mt-8">6. Contact</h2>
          <p>For privacy-related queries, contact us at privacy@businessos.app</p>
        </div>
      </main>
    </div>
  )
}
