"use client"

import type React from "react"

import { useRef, useState, forwardRef, useImperativeHandle } from "react"

interface SignatureCanvasProps {
  width?: number
  height?: number
  className?: string
}

export interface SignatureCanvasRef {
  clear: () => void
  getSignatureData: () => string | null
  isEmpty: () => boolean
}

export const SignatureCanvas = forwardRef<SignatureCanvasRef, SignatureCanvasProps>(
  ({ width = 600, height = 200, className = "" }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [isDrawing, setIsDrawing] = useState(false)
    const [isEmpty, setIsEmpty] = useState(true)

    useImperativeHandle(ref, () => ({
      clear: () => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        setIsEmpty(true)
      },
      getSignatureData: () => {
        const canvas = canvasRef.current
        if (!canvas || isEmpty) return null

        return canvas.toDataURL()
      },
      isEmpty: () => isEmpty,
    }))

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
      setIsDrawing(true)
      setIsEmpty(false)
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

    return (
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className={`border rounded cursor-crosshair bg-white ${className}`}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />
    )
  },
)

SignatureCanvas.displayName = "SignatureCanvas"
