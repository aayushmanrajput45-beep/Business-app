"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { demoBusiness } from "@/lib/demo-data"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Building2, User, FileText, CreditCard, Bell, Shield, Palette, Download } from "lucide-react"

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your business workspace configuration.</p>
      </div>

      <Tabs defaultValue="business">
        <TabsList className="flex-wrap">
          <TabsTrigger value="business"><Building2 className="w-4 h-4 mr-1" /> Business</TabsTrigger>
          <TabsTrigger value="billing"><CreditCard className="w-4 h-4 mr-1" /> Billing</TabsTrigger>
          <TabsTrigger value="templates"><FileText className="w-4 h-4 mr-1" /> Templates</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="w-4 h-4 mr-1" /> Notifications</TabsTrigger>
          <TabsTrigger value="data"><Download className="w-4 h-4 mr-1" /> Data</TabsTrigger>
        </TabsList>

        {/* Business Settings */}
        <TabsContent value="business">
          <Card>
            <CardHeader>
              <CardTitle>Business Information</CardTitle>
              <CardDescription>Update your business details and preferences.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleSave() }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Business Name</Label>
                    <Input defaultValue={demoBusiness.name} />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input type="email" defaultValue={demoBusiness.email || ""} />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input defaultValue={demoBusiness.phone || ""} />
                  </div>
                  <div className="space-y-2">
                    <Label>Website</Label>
                    <Input defaultValue={demoBusiness.website || ""} />
                  </div>
                  <div className="space-y-2">
                    <Label>GSTIN</Label>
                    <Input defaultValue={demoBusiness.gstin || ""} />
                  </div>
                  <div className="space-y-2">
                    <Label>Business Category</Label>
                    <Input value="Service Business" disabled />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Address</Label>
                  <Textarea defaultValue={demoBusiness.address || ""} rows={2} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>City</Label>
                    <Input defaultValue={demoBusiness.city || ""} />
                  </div>
                  <div className="space-y-2">
                    <Label>State</Label>
                    <Input defaultValue={demoBusiness.state || ""} />
                  </div>
                  <div className="space-y-2">
                    <Label>PIN Code</Label>
                    <Input defaultValue={demoBusiness.pincode || ""} />
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold mb-4">Invoice & Quotation Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Invoice Prefix</Label>
                      <Input defaultValue={demoBusiness.invoice_prefix} />
                    </div>
                    <div className="space-y-2">
                      <Label>Quotation Prefix</Label>
                      <Input defaultValue={demoBusiness.quotation_prefix} />
                    </div>
                    <div className="space-y-2">
                      <Label>Default Tax Rate (%)</Label>
                      <Select defaultValue={String(demoBusiness.default_tax_rate)}>
                        <option value="0">0%</option>
                        <option value="5">5%</option>
                        <option value="12">12%</option>
                        <option value="18">18%</option>
                        <option value="28">28%</option>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Payment Terms (days)</Label>
                      <Input type="number" defaultValue={demoBusiness.payment_terms} />
                    </div>
                    <div className="space-y-2">
                      <Label>Currency</Label>
                      <Select defaultValue={demoBusiness.currency}>
                        <option value="INR">INR (₹)</option>
                        <option value="USD">USD ($)</option>
                        <option value="GBP">GBP (£)</option>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Time Zone</Label>
                      <Select defaultValue={demoBusiness.timezone}>
                        <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                        <option value="UTC">UTC</option>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Default Terms & Conditions</Label>
                  <Textarea defaultValue={demoBusiness.terms_conditions || ""} rows={3} />
                </div>

                <div className="flex justify-end">
                  <Button type="submit">{saved ? "✓ Saved!" : "Save Changes"}</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing */}
        <TabsContent value="billing">
          <Card>
            <CardHeader>
              <CardTitle>Billing & Subscription</CardTitle>
              <CardDescription>Manage your plan and billing details.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg border bg-muted/30">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Current Plan: Starter (Free)</p>
                    <p className="text-sm text-muted-foreground">Basic features for getting started</p>
                  </div>
                  <Button variant="outline" size="sm">Upgrade Plan</Button>
                </div>
              </div>
              <div className="mt-4 text-sm text-muted-foreground">
                <p>Billing integration coming soon. Contact us for enterprise pricing.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Templates */}
        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <CardTitle>Document Templates</CardTitle>
              <CardDescription>Customize your quotation and invoice templates.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg border">
                  <p className="font-medium mb-1">Quotation Template</p>
                  <p className="text-sm text-muted-foreground mb-2">Default professional template</p>
                  <Button variant="outline" size="sm">Customize</Button>
                </div>
                <div className="p-4 rounded-lg border">
                  <p className="font-medium mb-1">Invoice Template</p>
                  <p className="text-sm text-muted-foreground mb-2">Standard invoice format</p>
                  <Button variant="outline" size="sm">Customize</Button>
                </div>
                <div className="p-4 rounded-lg border">
                  <p className="font-medium mb-1">Email Templates</p>
                  <p className="text-sm text-muted-foreground mb-2">Customize email notifications</p>
                  <Button variant="outline" size="sm" disabled>Coming Soon</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose what notifications you receive.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {["New lead assigned", "Follow-up reminders", "Invoice overdue", "Payment received", "Task assigned"].map((pref) => (
                  <label key={pref} className="flex items-center justify-between p-3 rounded-lg border">
                    <span className="text-sm">{pref}</span>
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data */}
        <TabsContent value="data">
          <Card>
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
              <CardDescription>Export your data or manage your account.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 rounded-lg border">
                  <p className="font-medium mb-1">Export All Data</p>
                  <p className="text-sm text-muted-foreground mb-3">Download all your business data as CSV files.</p>
                  <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" /> Export Data</Button>
                </div>
                <div className="p-4 rounded-lg border border-destructive/20">
                  <p className="font-medium mb-1 text-destructive">Delete Account</p>
                  <p className="text-sm text-muted-foreground mb-3">Permanently delete your account and all data. This cannot be undone.</p>
                  <Button variant="destructive" size="sm">Delete Account</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
