"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { Building2 } from "lucide-react"

export default function SettingsBusinessPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Building2 className="w-6 h-6" /> Business Settings
        </h1>
        <p className="text-muted-foreground">Configure your business profile and preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Business Information</CardTitle>
          <CardDescription>Update your business details and preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Business Name</Label>
              <Input id="name" defaultValue="Sharma Electricals & Services" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="contact@sharmaelectricals.demo" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" defaultValue="+91 98765 43210" />
            </div>
            <div>
              <Label htmlFor="gstin">GSTIN</Label>
              <Input id="gstin" defaultValue="27AABCS1234A1ZP" />
            </div>
            <div>
              <Label htmlFor="currency">Currency</Label>
              <Select id="currency" defaultValue="INR">
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="timezone">Timezone</Label>
              <Select id="timezone" defaultValue="Asia/Kolkata">
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York (EST)</option>
              </Select>
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Textarea id="address" defaultValue="42, MG Road" />
            </div>
            <div>
              <Label htmlFor="city">City</Label>
              <Input id="city" defaultValue="Pune" />
            </div>
            <div>
              <Label htmlFor="state">State</Label>
              <Input id="state" defaultValue="Maharashtra" />
            </div>
            <div>
              <Label htmlFor="pincode">PIN Code</Label>
              <Input id="pincode" defaultValue="411001" />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input id="country" defaultValue="India" />
            </div>
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoice & Quotation Settings</CardTitle>
          <CardDescription>Configure numbering and tax settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="invoicePrefix">Invoice Prefix</Label>
              <Input id="invoicePrefix" defaultValue="INV" />
            </div>
            <div>
              <Label htmlFor="quotationPrefix">Quotation Prefix</Label>
              <Input id="quotationPrefix" defaultValue="QT" />
            </div>
            <div>
              <Label htmlFor="taxRate">Default Tax Rate (%)</Label>
              <Input id="taxRate" type="number" defaultValue="18" />
            </div>
            <div>
              <Label htmlFor="paymentTerms">Payment Terms (days)</Label>
              <Input id="paymentTerms" type="number" defaultValue="30" />
            </div>
          </div>
          <div>
            <Label htmlFor="terms">Default Terms & Conditions</Label>
            <Textarea id="terms" defaultValue="Payment due within 30 days of invoice date." />
          </div>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  )
}
