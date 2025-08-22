"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Bell, Monitor, Cloud, Droplets, Circle, Camera, ScanLine } from "lucide-react"

export default function UploadPage() {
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
                <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
                  Home
                </Link>
                <Link href="/templates" className="text-gray-600 hover:text-gray-900">
                  Templates
                </Link>
                <Link href="/documents" className="text-gray-900 font-medium">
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
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Upload Document</h1>

        {/* Upload Options */}
        <div className="grid md:grid-cols-4 gap-4 mb-12">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <Monitor className="h-8 w-8 mx-auto mb-3 text-gray-600" />
              <h3 className="font-semibold">Device</h3>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <Cloud className="h-8 w-8 mx-auto mb-3 text-gray-600" />
              <h3 className="font-semibold">Google Drive</h3>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <Droplets className="h-8 w-8 mx-auto mb-3 text-gray-600" />
              <h3 className="font-semibold">Dropbox</h3>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <Circle className="h-8 w-8 mx-auto mb-3 text-gray-600" />
              <h3 className="font-semibold">OneDrive</h3>
            </CardContent>
          </Card>
        </div>

        {/* Scan Document */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Scan a document</CardTitle>
              <CardDescription>Use your phone to scan a document and upload it directly to SignEasy</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="mb-4">
                <ScanLine className="mr-2 h-4 w-4" />
                Scan Document
              </Button>
              <div className="w-full h-48 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <ScanLine className="h-12 w-12 mx-auto mb-2 text-orange-600" />
                  <p className="text-sm text-gray-600">Scan illustration</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Take a photo</CardTitle>
              <CardDescription>
                Use your phone to take a photo of a document and upload it directly to SignEasy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="mb-4">
                <Camera className="mr-2 h-4 w-4" />
                Take Photo
              </Button>
              <div className="w-full h-48 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Camera className="h-12 w-12 mx-auto mb-2 text-green-600" />
                  <p className="text-sm text-gray-600">Photo illustration</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
