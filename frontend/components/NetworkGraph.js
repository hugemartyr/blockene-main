"use client"
import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export default function NetworkGraph() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Network nodes
    const politicianNodes = [
      { x: canvas.width * 0.2, y: canvas.height * 0.3, id: "P1" },
      { x: canvas.width * 0.8, y: canvas.height * 0.3, id: "P2" },
      { x: canvas.width * 0.2, y: canvas.height * 0.7, id: "P3" },
      { x: canvas.width * 0.8, y: canvas.height * 0.7, id: "P4" },
      { x: canvas.width * 0.5, y: canvas.height * 0.5, id: "P5" },
    ]

    const citizenNodes = []
    for (let i = 0; i < 20; i++) {
      citizenNodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        id: `C${i}`,
        connectedTo: politicianNodes[Math.floor(Math.random() * politicianNodes.length)],
      })
    }

    let animationFrame
    let time = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.02

      // Draw connections
      ctx.strokeStyle = "rgba(34, 197, 94, 0.3)"
      ctx.lineWidth = 1
      citizenNodes.forEach((citizen) => {
        ctx.beginPath()
        ctx.moveTo(citizen.x, citizen.y)
        ctx.lineTo(citizen.connectedTo.x, citizen.connectedTo.y)
        ctx.stroke()
      })

      // Draw politician nodes (servers)
      politicianNodes.forEach((node, index) => {
        const pulse = Math.sin(time + index) * 0.3 + 0.7

        // Outer glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 30)
        gradient.addColorStop(0, `rgba(147, 51, 234, ${pulse * 0.8})`)
        gradient.addColorStop(1, "rgba(147, 51, 234, 0)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(node.x, node.y, 30, 0, Math.PI * 2)
        ctx.fill()

        // Main node
        ctx.fillStyle = "#8b5cf6"
        ctx.beginPath()
        ctx.arc(node.x, node.y, 15 * pulse, 0, Math.PI * 2)
        ctx.fill()

        // Node label
        ctx.fillStyle = "#ffffff"
        ctx.font = "12px monospace"
        ctx.textAlign = "center"
        ctx.fillText(node.id, node.x, node.y + 35)
      })

      // Draw citizen nodes (mobile phones)
      citizenNodes.forEach((node, index) => {
        const pulse = Math.sin(time * 2 + index * 0.5) * 0.2 + 0.8

        // Outer glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 15)
        gradient.addColorStop(0, `rgba(34, 197, 94, ${pulse * 0.6})`)
        gradient.addColorStop(1, "rgba(34, 197, 94, 0)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(node.x, node.y, 15, 0, Math.PI * 2)
        ctx.fill()

        // Main node
        ctx.fillStyle = "#22c55e"
        ctx.beginPath()
        ctx.arc(node.x, node.y, 6 * pulse, 0, Math.PI * 2)
        ctx.fill()
      })

      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="network-graph"
    >
      <canvas ref={canvasRef} className="w-full h-full" style={{ background: "transparent" }} />

      {/* Legend */}
      <div
        className="absolute top-4 right-4 rounded-lg p-3 space-y-2"
        style={{
          background: "rgba(31, 41, 55, 0.8)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full" style={{ background: "#8b5cf6" }}></div>
          <span className="text-sm text-gray-300">Politicians (Servers)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full" style={{ background: "#22c55e" }}></div>
          <span className="text-sm text-gray-300">Citizens (Mobile)</span>
        </div>
      </div>
    </motion.div>
  )
}
