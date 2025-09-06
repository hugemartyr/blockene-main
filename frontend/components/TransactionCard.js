"use client"
import { motion } from "framer-motion"
import { ArrowRight, Clock, Shield } from "lucide-react"

export default function TransactionCard({ transaction, index, isConfirmed = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className={`transaction-card ${isConfirmed ? "" : "pending"}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Shield className={`h-4 w-4 ${isConfirmed ? "text-green-400" : "text-yellow-400"}`} />
          <span className={`text-sm font-semibold ${isConfirmed ? "text-green-400" : "text-yellow-400"}`}>
            {isConfirmed ? "Confirmed" : "Pending"}
          </span>
        </div>
        <div className="flex items-center space-x-1 text-sm text-gray-400">
          <Clock className="h-3 w-3" />
          <span>{new Date(transaction.timestamp).toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-sm text-gray-400" style={{ fontFamily: "monospace" }}>
          ID: {transaction.id}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-center">
              <div className="text-sm text-gray-300">From</div>
              <div className="font-semibold text-cyan-400">{transaction.sender}</div>
            </div>

            <ArrowRight className="h-5 w-5 text-purple-400" />

            <div className="text-center">
              <div className="text-sm text-gray-300">To</div>
              <div className="font-semibold text-cyan-400">{transaction.receiver}</div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-300">Amount</div>
            <div className="text-xl font-bold text-green-400">${transaction.amount}</div>
          </div>
        </div>

        <div className="rounded-lg p-2" style={{ background: "rgba(55, 65, 81, 0.3)" }}>
          <div className="text-sm text-gray-400 mb-1">Signature</div>
          <div
            className="text-sm text-purple-400"
            style={{
              fontFamily: "monospace",
              wordBreak: "break-all",
            }}
          >
            {transaction.signature}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
