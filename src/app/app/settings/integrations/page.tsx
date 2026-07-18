import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Settings, Plug, AlertCircle } from "lucide-react"

const integrations = [
  {
    id: "razorpay",
    name: "Razorpay",
    description: "Accept online payments from customers",
    category: "Payments",
    status: "coming_soon" as const,
    icon: "💳",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    description: "Send invoices and quotations via WhatsApp",
    category: "Communication",
    status: "coming_soon" as const,
    icon: "💬",
  },
  {
    id: "gst",
    name: "GST Filing",
    description: "Auto-generate GST returns from invoice data",
    category: "Tax",
    status: "coming_soon" as const,
    icon: "📋",
  },
  {
    id: "tally",
    name: "Tally Integration",
    description: "Sync invoices and payments with Tally",
    category: "Accounting",
    status: "coming_soon" as const,
    icon: "📊",
  },
  {
    id: "google",
    name: "Google Calendar",
    description: "Sync appointments and tasks with Google Calendar",
    category: "Productivity",
    status: "coming_soon" as const,
    icon: "📅",
  },
  {
    id: "sms",
    name: "SMS Gateway",
    description: "Send SMS notifications to customers",
    category: "Communication",
    status: "coming_soon" as const,
    icon: "📱",
  },
]

export default function SettingsIntegrationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Plug className="w-6 h-6" /> Integrations
        </h1>
        <p className="text-muted-foreground">Connect Business OS with your favourite tools.</p>
      </div>

      <div className="p-4 rounded-lg bg-blue-50 border border-blue-100 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-900">Integrations Coming Soon</p>
          <p className="text-sm text-blue-700">
            Integration setup requires API credentials. Once configured, update your{" "}
            <code className="px-1 bg-blue-100 rounded text-xs">.env.local</code> file. 
            See <code className="px-1 bg-blue-100 rounded text-xs">.env.example</code> for the required keys.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {integrations.map((integration) => (
          <Card key={integration.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{integration.icon}</div>
                  <div>
                    <h3 className="font-semibold">{integration.name}</h3>
                    <p className="text-sm text-muted-foreground">{integration.description}</p>
                    <Badge variant="outline" className="mt-2 text-xs">{integration.category}</Badge>
                  </div>
                </div>
                <Button variant="outline" size="sm" disabled>
                  Coming Soon
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
