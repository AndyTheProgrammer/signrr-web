import { type NextRequest, NextResponse } from "next/server"

// In a real application, you would save to a database
// For this demo, we'll simulate saving to a secure backend
const signatures: Array<{
  id: string
  signature: string
  type: "drawn" | "typed"
  createdAt: Date
}> = []

export async function POST(request: NextRequest) {
  try {
    const { signature, type } = await request.json()

    if (!signature || !type) {
      return NextResponse.json({ error: "Signature and type are required" }, { status: 400 })
    }

    // Generate a unique ID
    const id = Math.random().toString(36).substring(2, 15)

    // Save signature (in a real app, this would go to a secure database)
    const newSignature = {
      id,
      signature,
      type,
      createdAt: new Date(),
    }

    signatures.push(newSignature)

    return NextResponse.json({
      success: true,
      id,
      message: "Signature saved successfully",
    })
  } catch (error) {
    console.error("Error saving signature:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET() {
  try {
    // In a real app, you would filter by user ID
    return NextResponse.json({
      signatures: signatures.map(({ signature, ...rest }) => ({
        ...rest,
        // Don't return the actual signature data for security
        hasSignature: true,
      })),
    })
  } catch (error) {
    console.error("Error fetching signatures:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
