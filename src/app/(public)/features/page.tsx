import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, FileText, BarChart3, Calendar, Package, Shield, CheckCircle2, ArrowRight } from "lucide-react"

const features = [
  { icon: Users, title: "CRM & Lead Management", description: "Track leads from first enquiry to won deal. Kanban pipeline views, detailed activity timelines, follow-up reminders, and automatic lead-to-customer conversion.", points: ["Kanban board view", "Lead scoring & priority", "Source tracking", "Follow-up reminders", "Convert to customer"] },
  { icon: FileText, title: "Quotations & Invoices", description: "Create professional quotations, convert them to invoices with one click. GST-ready with HSN/SAC codes, CGST/SGST/IGST calculations, and beautiful PDF templates.", points: ["Auto-numbering", "PDF generation", "Convert quote to invoice", "GST calculations", "Shareable links"] },
  { icon: BarChart3, title: "Reports & Analytics", description: "Real-time business insights with revenue tracking, expense analysis, lead conversion rates, and team performance metrics. Export reports to CSV anytime.", points: ["Revenue reports", "Expense breakdowns", "Lead conversion rates", "Team performance", "CSV export"] },
  { icon: Calendar, title: "Tasks & Calendar", description: "Never miss a follow-up or deadline. Create tasks, set reminders, manage recurring tasks, and view everything on an intuitive calendar.", points: ["Task management", "Calendar view", "Recurring tasks", "Team assignments", "Due date alerts"] },
  { icon: Package, title: "Products & Services", description: "Manage your complete product and service catalog with pricing, tax rates, HSN/SAC codes, categories, and bulk import/export capabilities.", points: ["Product catalog", "Service management", "HSN/SAC codes", "CSV import/export", "Pricing management"] },
  { icon: Shield, title: "Team & Permissions", description: "Invite team members with role-based access control. Seven predefined roles from Owner to Viewer, with server-side permission enforcement.", points: ["Role-based access", "Team invitations", "Activity logging", "7 role types", "Server-side enforcement"] },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">Business OS</Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/features" className="text-sm font-medium text-primary">Features</Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</Link>
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">Sign In</Link>
          </nav>
          <Button size="sm" asChild><Link href="/register">Start Free</Link></Button>
        </div>
      </header>

      <main className="container py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Powerful Features for Your Business</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage leads, customers, invoices, payments, projects, and team — in one place.
          </p>
        </div>

        <div className="space-y-20">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className={`flex flex-col ${i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center`}>
                <div className="flex-1">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold mb-3">{feature.title}</h2>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1 w-full">
                  <div className="aspect-video rounded-xl bg-muted border flex items-center justify-center">
                    <Icon className="w-16 h-16 text-muted-foreground/30" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-20">
          <h2 className="text-2xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-muted-foreground mb-6">Set up your workspace in under 5 minutes.</p>
          <Button size="lg" asChild>
            <Link href="/register">Start Free <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </main>
    </div>
  )
}
