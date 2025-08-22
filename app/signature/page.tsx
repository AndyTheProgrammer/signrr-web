"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SignaturePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [typedSignature, setTypedSignature] = useState("")
  const [savedSignatures, setSavedSignatures] = useState<string[]>([])

  useEffect(() => {
    // Load saved signatures from localStorage
    const saved = localStorage.getItem("signatures")
    if (saved) {
      setSavedSignatures(JSON.parse(saved))
    }
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.beginPath()
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.strokeStyle = "#000"
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  const saveSignature = async () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dataURL = canvas.toDataURL()

    // Save to backend
    try {
      const response = await fetch("/api/signatures", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          signature: dataURL,
          type: "drawn",
        }),
      })

      if (response.ok) {
        const newSignatures = [...savedSignatures, dataURL]
        setSavedSignatures(newSignatures)
        localStorage.setItem("signatures", JSON.stringify(newSignatures))
        alert("Signature saved successfully!")
      }
    } catch (error) {
      console.error("Error saving signature:", error)
      alert("Error saving signature")
    }
  }

  const saveTypedSignature = async () => {
    if (!typedSignature.trim()) return

    try {
      const response = await fetch("/api/signatures", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          signature: typedSignature,
          type: "typed",
        }),
      })

      if (response.ok) {
        alert("Typed signature saved successfully!")
      }
    } catch (error) {
      console.error("Error saving typed signature:", error)
      alert("Error saving typed signature")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Signature</h1>
          <p className="text-gray-600">Create and save your signature for signing documents</p>
        </div>

        <Tabs defaultValue="draw" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="draw">Draw</TabsTrigger>
            <TabsTrigger value="type">Type</TabsTrigger>
            <TabsTrigger value="saved">Saved</TabsTrigger>
          </TabsList>

          <TabsContent value="draw">
            <Card>
              <CardHeader>
                <CardTitle>Draw Your Signature</CardTitle>
                <CardDescription>Use your mouse or touch screen to draw your signature</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                  <canvas
                    ref={canvasRef}
                    width={600}
                    height={200}
                    className="w-full border rounded cursor-crosshair bg-white"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={clearCanvas} variant="outline">
                    Clear
                  </Button>
                  <Button onClick={saveSignature}>Save Signature</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="type">
            <Card>
              <CardHeader>
                <CardTitle>Type Your Signature</CardTitle>
                <CardDescription>Type your name to create a signature</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="typed-signature">Your Name</Label>
                  <Input
                    id="typed-signature"
                    value={typedSignature}
                    onChange={(e) => setTypedSignature(e.target.value)}
                    placeholder="Enter your full name"
                    className="text-2xl font-serif"
                  />
                </div>
                {typedSignature && (
                  <div className="p-4 border rounded-lg bg-white">
                    <p className="text-3xl font-serif italic">{typedSignature}</p>
                  </div>
                )}
                <Button onClick={saveTypedSignature} disabled={!typedSignature.trim()}>
                  Save Typed Signature
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="saved">
            <Card>
              <CardHeader>
                <CardTitle>Saved Signatures</CardTitle>
                <CardDescription>Your previously saved signatures</CardDescription>
              </CardHeader>
              <CardContent>
                {savedSignatures.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No saved signatures yet</p>
                ) : (
                  <div className="grid gap-4">
                    {savedSignatures.map((signature, index) => (
                      <div key={index} className="border rounded-lg p-4 bg-white">
                        <img
                          src={signature || "/placeholder.svg"}
                          alt={`Signature ${index + 1}`}
                          className="max-h-20"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
