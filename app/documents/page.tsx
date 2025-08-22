"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Home, FileText, Users } from "lucide-react"

export default function DocumentsPage() {
  const documents = [
    { name: "Q2 Sales Forecast", status: "Needs attention", lastModified: "2 days ago", sentTo: "Jane Doe" },
    { name: "Q3 Sales Forecast", status: "Needs attention", lastModified: "2 days ago", sentTo: "Jane Doe" },
    { name: "Q4 Sales Forecast", status: "Needs attention", lastModified: "2 days ago", sentTo: "Jane Doe" },
    { name: "Q1 Sales Forecast", status: "Needs attention", lastModified: "2 days ago", sentTo: "Jane Doe" },
    { name: "Invoice #123", status: "Needs attention", lastModified: "2 days ago", sentTo: "Jane Doe" },
    { name: "Invoice #124", status: "Needs attention", lastModified: "2 days ago", sentTo: "Jane Doe" },
    { name: "Invoice #125", status: "Needs attention", lastModified: "2 days ago", sentTo: "Jane Doe" },
  ]

  const tabs = ["All", "Drafts", "Needs attention", "Completed", "Archived"]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">
        <div className="p-4">
          <h2 className="font-semibold text-gray-900">Acme Inc.</h2>
        </div>
        <nav className="space-y-1 px-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Home className="h-5 w-5" />
            Dashboard
          </Link>
          <Link href="/documents" className="flex items-center gap-3 px-3 py-2 bg-gray-100 text-gray-900 rounded-lg">
            <FileText className="h-5 w-5" />
            Documents
          </Link>
          <Link
            href="/templates"
            className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <FileText className="h-5 w-5" />
            Templates
          </Link>
          <Link
            href="/signers"
            className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Users className="h-5 w-5" />
            Signers
          </Link>
          <Link href="/teams" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <Users className="h-5 w-5" />
            Teams
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="border-b bg-white px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">All documents</h1>
            <Button>New document</Button>
          </div>
        </div>

        <div className="p-6">
          {/* Tabs */}
          <div className="flex gap-6 mb-6 border-b">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                  tab === "All"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search and Filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input placeholder="Search documents" className="pl-10" />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Sort by: Date created
            </Button>
          </div>

          {/* Documents Table */}
          <div className="bg-white rounded-lg border">
            <div className="grid grid-cols-5 gap-4 p-4 border-b bg-gray-50 font-medium text-sm text-gray-600">
              <div>Document</div>
              <div>Status</div>
              <div>Last modified</div>
              <div>Sent to</div>
              <div>Actions</div>
            </div>

            {documents.map((doc, index) => (
              <div key={index} className="grid grid-cols-5 gap-4 p-4 border-b hover:bg-gray-50">
                <div className="font-medium text-gray-900">{doc.name}</div>
                <div>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    {doc.status}
                  </Badge>
                </div>
                <div className="text-gray-600">{doc.lastModified}</div>
                <div className="text-gray-600">{doc.sentTo}</div>
                <div>
                  <Button variant="ghost" size="sm" className="text-blue-600">
                    View details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
