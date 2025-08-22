"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Search,
  Bell,
  Upload,
  FileText,
  PenTool,
  Clock,
  Calendar,
  ImageIcon,
  CheckSquare,
  LinkIcon,
} from "lucide-react"

export default function DashboardPage() {
  const quickActions = [
    {
      title: "Sign a document",
      description: "Sign a document with your saved signature or initials",
      icon: PenTool,
      color: "bg-amber-100",
    },
    {
      title: "Request a signature",
      description: "Send a signature request to anyone, or multiple people",
      icon: FileText,
      color: "bg-blue-100",
    },
    {
      title: "Fill out a form",
      description: "Fill out a form with text, numbers, dates, checkboxes, and more",
      icon: CheckSquare,
      color: "bg-green-100",
    },
    {
      title: "Send a reminder",
      description: "Remind the recipient of a signature request",
      icon: Clock,
      color: "bg-orange-100",
    },
    {
      title: "Add a signature",
      description: "Add your signature or initials to a document",
      icon: PenTool,
      color: "bg-purple-100",
    },
    {
      title: "Add a date",
      description: "Add today's date to your document",
      icon: Calendar,
      color: "bg-teal-100",
    },
    {
      title: "Add a text",
      description: "Add text to your document",
      icon: FileText,
      color: "bg-indigo-100",
    },
    {
      title: "Add an image",
      description: "Add an image to your document",
      icon: ImageIcon,
      color: "bg-pink-100",
    },
    {
      title: "Add a checkbox",
      description: "Add a checkbox to your document",
      icon: CheckSquare,
      color: "bg-cyan-100",
    },
    {
      title: "Add a hyperlink",
      description: "Add a hyperlink to your document",
      icon: LinkIcon,
      color: "bg-yellow-100",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-black rounded"></div>
                <span className="text-xl font-semibold">SignEasy</span>
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                <Link href="/dashboard" className="text-gray-900 font-medium">
                  Home
                </Link>
                <Link href="/templates" className="text-gray-600 hover:text-gray-900">
                  Templates
                </Link>
                <Link href="/documents" className="text-gray-600 hover:text-gray-900">
                  Documents
                </Link>
                <Link href="/signers" className="text-gray-600 hover:text-gray-900">
                  Signers
                </Link>
                <Link href="/integrations" className="text-gray-600 hover:text-gray-900">
                  Integrations
                </Link>
                <Link href="/help" className="text-gray-600 hover:text-gray-900">
                  Help
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Search className="h-5 w-5 text-gray-400" />
              <Bell className="h-5 w-5 text-gray-400" />
              <Avatar>
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your documents</h1>
          <p className="text-gray-600">Recent documents and quick actions</p>
        </div>

        {/* Document Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Upload a document</CardTitle>
              <CardDescription>
                Choose a file to upload from your computer, Google Drive, Dropbox, OneDrive, Box, or Evernote.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/upload">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Start a new document</CardTitle>
              <CardDescription>Create a new signature request, fillable form, or other document type.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/create">
                  <FileText className="mr-2 h-4 w-4" />
                  New Document
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {quickActions.map((action, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className={`w-full h-24 ${action.color} rounded-lg mb-3 flex items-center justify-center`}>
                    <action.icon className="h-8 w-8 text-gray-700" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{action.title}</h3>
                  <p className="text-xs text-gray-600 line-clamp-2">{action.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
