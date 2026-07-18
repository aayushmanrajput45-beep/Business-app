import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Zap, Target, Heart, Shield } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">Business OS</Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild><Link href="/login">Sign In</Link></Button>
            <Button size="sm" asChild><Link href="/register">Start Free</Link></Button>
          </div>
        </div>
      </header>

      <main className="container py-20 max-w-3xl">
        <h1 className="text-4xl font-bold mb-6">About Business OS</h1>
        <div className="prose prose-lg space-y-6">
          <p className="text-muted-foreground">
            Business OS is a professional business management platform designed for businesses of all types and sizes. 
            We believe every business deserves access to powerful tools for managing customers, invoices, projects, and team collaboration — without the complexity or cost of enterprise software.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="p-6 rounded-xl border">
              <Target className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Our Mission</h3>
              <p className="text-sm text-muted-foreground">
                Make professional business management accessible to every business, from freelancers to growing enterprises.
              </p>
            </div>
            <div className="p-6 rounded-xl border">
              <Heart className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Our Values</h3>
              <p className="text-sm text-muted-foreground">
                Simplicity, reliability, and customer success drive everything we build.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold">What Makes Us Different</h2>
          <ul className="space-y-3">
            <li><strong>Category-aware:</strong> We personalize the experience based on your business type — service, retail, construction, education, and more.</li>
            <li><strong>India-first:</strong> Built with GST, HSN/SAC, CGST/SGST/IGST, and Indian business practices in mind.</li>
            <li><strong>All-in-one:</strong> CRM, invoicing, payments, projects, tasks, and team management in a single platform.</li>
            <li><strong>Affordable:</strong> Start free, upgrade when you need more. No hidden fees.</li>
            <li><strong>Secure:</strong> Enterprise-grade security with role-based access and data encryption.</li>
          </ul>

          <div className="p-6 rounded-xl bg-muted mt-8">
            <h3 className="font-semibold mb-2">Contact Us</h3>
            <p className="text-sm text-muted-foreground">
              Have questions? Reach out at <a href="mailto:hello@businessos.app" className="text-primary">hello@businessos.app</a>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
