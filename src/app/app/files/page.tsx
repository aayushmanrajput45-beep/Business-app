"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FolderOpen, Upload, FileText, Image, File } from "lucide-react"

interface DemoFile {
  id: string
  name: string
  type: string
  size: string
  relatedTo: string
  uploadedAt: string
  icon: "document" | "image" | "file"
}

const demoFiles: DemoFile[] = [
  { id: "f1", name: "Quotation-QT-2024-001.pdf", type: "pdf", size: "245 KB", relatedTo: "Quotation QT-2024-001", uploadedAt: "Jul 1, 2024", icon: "document" },
  { id: "f2", name: "Invoice-INV-2024-001.pdf", type: "pdf", size: "180 KB", relatedTo: "Invoice INV-2024-001", uploadedAt: "Mar 15, 2024", icon: "document" },
  { id: "f3", name: "Kumar-site-photos.zip", type: "zip", size: "5.2 MB", relatedTo: "Project: Kumar Residence", uploadedAt: "Jun 10, 2024", icon: "file" },
  { id: "f4", name: "AMC-Contract-Patel.pdf", type: "pdf", size: "320 KB", relatedTo: "Project: Patel Corp AMC", uploadedAt: "Apr 1, 2024", icon: "document" },
  { id: "f5", name: "Electrical-layout.jpg", type: "image", size: "1.8 MB", relatedTo: "Lead: Kavita Joshi", uploadedAt: "Jul 5, 2024", icon: "image" },
]

const fileIcons = {
  document: FileText,
  image: Image,
  file: File,
}

export default function FilesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Files</h1>
          <p className="text-muted-foreground">Manage documents and attachments.</p>
        </div>
        <Button disabled>
          <Upload className="w-4 h-4 mr-2" /> Upload File
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {demoFiles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <FolderOpen className="w-12 h-12 text-muted-foreground/50 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No files uploaded</h3>
              <p className="text-sm text-muted-foreground mb-4">Upload documents, images, and more</p>
            </div>
          ) : (
            <div className="divide-y">
              {demoFiles.map((file) => {
                const Icon = fileIcons[file.icon]
                return (
                  <div key={file.id} className="flex items-center gap-4 p-4 hover:bg-muted/50">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.relatedTo}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{file.size}</p>
                      <p className="text-xs text-muted-foreground">{file.uploadedAt}</p>
                    </div>
                    <Badge variant="outline" className="text-xs capitalize">{file.type}</Badge>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="p-4 rounded-lg bg-muted/50 border">
        <p className="text-sm text-muted-foreground">
          <strong>File storage</strong> — Files can be attached to customers, leads, quotations, invoices, expenses, projects, and tasks. 
          Maximum file size: 10 MB. Supported formats: PDF, images, documents.
        </p>
      </div>
    </div>
  )
}
