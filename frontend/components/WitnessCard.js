"use client"
import { motion } from "framer-motion"
import { User, Shield } from "lucide-react"

export default function WitnessCard({ witness, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      className="witness-card"
    >
      <div className="flex items-center space-x-3 mb-3">
        <div className="p-2 rounded-full" style={{ background: "rgba(96, 165, 250, 0.2)" }}>
          <User className="h-4 w-4 text-blue-400" />
        </div>
        <div>
          <div className="text-sm text-gray-300">Citizen</div>
          <div className="font-semibold text-blue-400">#{witness.citizen}</div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Shield className="h-3 w-3 text-green-400" />
          <span className="text-sm text-gray-400">Signature</span>
        </div>
        <div
          className="rounded p-2 text-sm text-green-400"
          style={{
            background: "rgba(55, 65, 81, 0.3)",
            fontFamily: "monospace",
            wordBreak: "break-all",
          }}
        >
          {witness.signature}
        </div>
      </div>
    </motion.div>
  )
}
