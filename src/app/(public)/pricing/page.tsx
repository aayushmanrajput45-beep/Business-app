import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, ArrowRight } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for individuals and small businesses getting started.",
    features: ["Up to 50 customers", "Up to 100 invoices/month", "Basic reports", "Lead management", "Task tracking", "1 team member", "Email support"],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Professional",
    price: "₹999",
    period: "/month",
    description: "For growing businesses that need more power and collaboration.",
    features: ["Unlimited customers", "Unlimited invoices", "Advanced reports", "Quotation management", "Project management", "Up to 10 team members", "Custom templates", "Priority support", "API access", "File storage (5 GB)"],
    cta: "Start 14-Day Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with complex requirements.",
    features: ["Everything in Professional", "Multi-branch support", "Unlimited team members", "Custom integrations", "Dedicated account manager", "SLA guarantee", "On-premise option", "Custom training", "Priority phone support", "Advanced security"],
    cta: "Contact Sales",
    highlight: false,
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-xl">Business OS</Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
            <Link href="/pricing" className="text-sm font-medium text-primary">Pricing</Link>
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">Sign In</Link>
          </nav>
          <Button size="sm" asChild><Link href="/register">Start Free</Link></Button>
        </div>
      </header>

      <main className="container py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start free, upgrade when you need more. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card key={plan.name} className={plan.highlight ? "border-primary shadow-lg ring-1 ring-primary relative" : ""}>
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                  MOST POPULAR
                </div>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant={plan.highlight ? "default" : "outline"} asChild>
                  <Link href="/register">{plan.cta}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">All plans include SSL encryption, daily backups, and 99.9% uptime.</p>
          <Link href="/contact" className="text-primary hover:underline text-sm">Need a custom plan? Contact us →</Link>
        </div>
      </main>
    </div>
  )
}
