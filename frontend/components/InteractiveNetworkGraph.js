"use client"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import Button from "./UI/Button"

export default function InteractiveNetworkGraph() {
  const canvasRef = useRef(null)
  const [selectedNode, setSelectedNode] = useState(null)
  const [nodes, setNodes] = useState([])
  const [connections, setConnections] = useState([])
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initializeNodes()
    }

    const initializeNodes = () => {
      const politicianNodes = [
        { x: canvas.width * 0.2, y: canvas.height * 0.3, id: "POLITICIAN_01", type: "politician", status: "active" },
        { x: canvas.width * 0.8, y: canvas.height * 0.3, id: "POLITICIAN_02", type: "politician", status: "active" },
        { x: canvas.width * 0.2, y: canvas.height * 0.7, id: "POLITICIAN_03", type: "politician", status: "syncing" },
        { x: canvas.width * 0.8, y: canvas.height * 0.7, id: "POLITICIAN_04", type: "politician", status: "active" },
        { x: canvas.width * 0.5, y: canvas.height * 0.5, id: "POLITICIAN_05", type: "politician", status: "leader" },
      ]

      const citizenNodes = []
      for (let i = 0; i < 25; i++) {
        const connectedTo = politicianNodes[Math.floor(Math.random() * politicianNodes.length)]
        citizenNodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          id: `CITIZEN_${String(i + 1).padStart(3, "0")}`,
          type: "citizen",
          status: Math.random() > 0.8 ? "offline" : "online",
          connectedTo: connectedTo,
          transactions: Math.floor(Math.random() * 10),
        })
      }

      setNodes([...politicianNodes, ...citizenNodes])

      const newConnections = citizenNodes.map((citizen) => ({
        from: citizen,
        to: citizen.connectedTo,
        strength: Math.random(),
      }))
      setConnections(newConnections)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    let animationFrame
    let time = 0

    const animate = () => {
      if (!isAnimating) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.02

      // Draw connections with data flow animation
      connections.forEach((connection, index) => {
        const { from, to, strength } = connection

        // Animated data packets
        const packetPosition = (time * 2 + index * 0.5) % 1
        const packetX = from.x + (to.x - from.x) * packetPosition
        const packetY = from.y + (to.y - from.y) * packetPosition

        // Connection line
        ctx.strokeStyle = `rgba(0, 255, 255, ${0.2 + strength * 0.3})`
        ctx.lineWidth = 1 + strength * 2
        ctx.beginPath()
        ctx.moveTo(from.x, from.y)
        ctx.lineTo(to.x, to.y)
        ctx.stroke()

        // Data packet
        ctx.fillStyle = "#ff0080"
        ctx.beginPath()
        ctx.arc(packetX, packetY, 3, 0, Math.PI * 2)
        ctx.fill()
      })

      // Draw nodes
      nodes.forEach((node, index) => {
        const pulse = Math.sin(time + index * 0.5) * 0.3 + 0.7

        if (node.type === "politician") {
          // Politician nodes (servers)
          const colors = {
            active: "#00ffff",
            syncing: "#ffff00",
            leader: "#ff0080",
          }

          const color = colors[node.status] || "#00ffff"

          // Outer glow
          const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 40)
          gradient.addColorStop(0, `${color}80`)
          gradient.addColorStop(1, `${color}00`)

          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(node.x, node.y, 40, 0, Math.PI * 2)
          ctx.fill()

          // Main node
          ctx.fillStyle = color
          ctx.beginPath()
          ctx.arc(node.x, node.y, 18 * pulse, 0, Math.PI * 2)
          ctx.fill()

          // Status indicator
          if (node.status === "leader") {
            ctx.strokeStyle = "#ff0080"
            ctx.lineWidth = 3
            ctx.beginPath()
            ctx.arc(node.x, node.y, 25, 0, Math.PI * 2)
            ctx.stroke()
          }

          // Node label
          ctx.fillStyle = "#ffffff"
          ctx.font = "10px Courier New"
          ctx.textAlign = "center"
          ctx.fillText(node.id, node.x, node.y + 45)
          ctx.fillText(node.status.toUpperCase(), node.x, node.y + 58)
        } else {
          // Citizen nodes (mobile devices)
          const color = node.status === "online" ? "#00ff00" : "#666666"

          // Outer glow
          const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 20)
          gradient.addColorStop(0, `${color}60`)
          gradient.addColorStop(1, `${color}00`)

          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(node.x, node.y, 20, 0, Math.PI * 2)
          ctx.fill()

          // Main node
          ctx.fillStyle = color
          ctx.beginPath()
          ctx.arc(node.x, node.y, 8 * pulse, 0, Math.PI * 2)
          ctx.fill()

          // Transaction indicator
          if (node.transactions > 5) {
            ctx.fillStyle = "#ffff00"
            ctx.beginPath()
            ctx.arc(node.x + 10, node.y - 10, 3, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      })

      animationFrame = requestAnimationFrame(animate)
    }

    animate()

    // Mouse interaction
    const handleClick = (event) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      const clickedNode = nodes.find((node) => {
        const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2)
        return distance < (node.type === "politician" ? 25 : 15)
      })

      setSelectedNode(clickedNode)
    }

    canvas.addEventListener("click", handleClick)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      canvas.removeEventListener("click", handleClick)
      cancelAnimationFrame(animationFrame)
    }
  }, [isAnimating, nodes, connections])

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  const addRandomNode = () => {
    const canvas = canvasRef.current
    const newNode = {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      id: `CITIZEN_${String(nodes.filter((n) => n.type === "citizen").length + 1).padStart(3, "0")}`,
      type: "citizen",
      status: "online",
      connectedTo: nodes.find((n) => n.type === "politician"),
      transactions: 0,
    }

    setNodes([...nodes, newNode])
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="network-graph"
    >
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />

      {/* Controls */}
      <div className="absolute top-4 left-4 space-y-2">
        <Button variant={isAnimating ? "accent" : "primary"} size="sm" onClick={toggleAnimation}>
          {isAnimating ? "PAUSE" : "RESUME"}
        </Button>
        <Button variant="success" size="sm" onClick={addRandomNode}>
          ADD NODE
        </Button>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 card p-3 space-y-2 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full bg-primary border border-primary"></div>
          <span>Politicians (Active)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full" style={{ background: "#ffff00" }}></div>
          <span>Politicians (Syncing)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full" style={{ background: "#ff0080" }}></div>
          <span>Politicians (Leader)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full" style={{ background: "#00ff00" }}></div>
          <span>Citizens (Online)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full" style={{ background: "#666666" }}></div>
          <span>Citizens (Offline)</span>
        </div>
      </div>

      {/* Node Info Panel */}
      {selectedNode && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute bottom-4 left-4 card p-4 min-w-64"
        >
          <h3 className="text-lg font-bold text-accent mb-2">{selectedNode.id}</h3>
          <div className="space-y-1 text-sm">
            <div>
              Type: <span className="text-primary">{selectedNode.type.toUpperCase()}</span>
            </div>
            <div>
              Status: <span className="text-success">{selectedNode.status.toUpperCase()}</span>
            </div>
            {selectedNode.type === "citizen" && (
              <>
                <div>
                  Transactions: <span className="text-warning">{selectedNode.transactions}</span>
                </div>
                <div>
                  Connected to: <span className="text-accent">{selectedNode.connectedTo?.id}</span>
                </div>
              </>
            )}
          </div>
          <Button variant="error" size="sm" onClick={() => setSelectedNode(null)} className="mt-3">
            CLOSE
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}
