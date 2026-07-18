import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, CheckCircle2, Zap } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for getting started",
    features: ["Up to 50 customers", "100 invoices/month", "Basic reports", "1 team member", "Email support"],
    current: true,
  },
  {
    name: "Professional",
    price: "₹999",
    period: "/month",
    description: "For growing businesses",
    features: ["Unlimited customers", "Unlimited invoices", "Advanced reports", "Up to 10 team members", "Priority support", "Custom templates", "API access", "5 GB file storage"],
    current: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations",
    features: ["Everything in Pro", "Multi-branch support", "Unlimited team members", "Custom integrations", "Dedicated account manager", "SLA guarantee", "On-premise option"],
    current: false,
  },
]

export default function SettingsBillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <CreditCard className="w-6 h-6" /> Billing & Subscription
        </h1>
        <p className="text-muted-foreground">Manage your plan and billing details.</p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Current Plan
            <Badge variant="secondary">Starter</Badge>
          </CardTitle>
          <CardDescription>You are currently on the free Starter plan.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 rounded-lg border">
              <p className="text-xs text-muted-foreground">Customers</p>
              <p className="text-lg font-bold">— / 50</p>
            </div>
            <div className="p-3 rounded-lg border">
              <p className="text-xs text-muted-foreground">Invoices This Month</p>
              <p className="text-lg font-bold">— / 100</p>
            </div>
            <div className="p-3 rounded-lg border">
              <p className="text-xs text-muted-foreground">Team Members</p>
              <p className="text-lg font-bold">— / 1</p>
            </div>
            <div className="p-3 rounded-lg border">
              <p className="text-xs text-muted-foreground">File Storage</p>
              <p className="text-lg font-bold">— / 1 GB</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Plans */}
      <div className="grid md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <Card key={plan.name} className={plan.current ? "border-primary ring-1 ring-primary" : ""}>
            <CardContent className="p-6">
              {plan.current && (
                <Badge className="mb-2 gap-1"><CheckCircle2 className="w-3 h-3" /> Current Plan</Badge>
              )}
              <h3 className="text-lg font-bold">{plan.name}</h3>
              <div className="my-3">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" /> {f}
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.current ? "outline" : "default"}
                disabled={plan.current}
              >
                {plan.current ? "Current Plan" : plan.price === "Custom" ? "Contact Sales" : "Upgrade"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground text-center">
            Payment integration coming soon. For enterprise inquiries, contact{" "}
            <a href="mailto:sales@businessos.app" className="text-primary hover:underline">sales@businessos.app</a>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
