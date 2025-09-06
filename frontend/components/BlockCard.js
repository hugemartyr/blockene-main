"use client"
import { motion } from "framer-motion"
import { Hash, Clock, Database } from "lucide-react"

export default function BlockCard({ block, index, showArrow = true }) {
  return (
    <div className="flex items-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ scale: 1.02, y: -5 }}
        className="block-card"
      >
        {/* Block Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Database className="h-5 w-5 text-cyan-400" />
            <span className="text-cyan-400 font-semibold">Block #{index}</span>
          </div>
          <div className="text-sm text-gray-400">Nonce: {block.header.nounce}</div>
        </div>

        {/* Hash Information */}
        <div className="space-y-3 mb-4">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Hash className="h-4 w-4 text-purple-400" />
              <span className="text-sm text-gray-300">Current Hash</span>
            </div>
            <div
              className="rounded-lg p-2 text-sm text-green-400"
              style={{
                background: "rgba(55, 65, 81, 0.5)",
                fontFamily: "monospace",
                wordBreak: "break-all",
              }}
            >
              {block.hash}
            </div>
          </div>

          {block.header.prevHash !== "0000000000000000000000000000000000000000000000000000000000000000" && (
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Hash className="h-4 w-4 text-orange-400" />
                <span className="text-sm text-gray-300">Previous Hash</span>
              </div>
              <div
                className="rounded-lg p-2 text-sm text-orange-400"
                style={{
                  background: "rgba(55, 65, 81, 0.5)",
                  fontFamily: "monospace",
                  wordBreak: "break-all",
                }}
              >
                {block.header.prevHash}
              </div>
            </div>
          )}
        </div>

        {/* Transactions */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <Clock className="h-4 w-4 text-yellow-400" />
            <span className="text-sm text-gray-300">Transactions ({block.header.noOfTransactions})</span>
          </div>

          {block.data.transactions.length > 0 ? (
            <div className="space-y-2">
              {block.data.transactions.map((tx, txIndex) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + txIndex * 0.05 }}
                  className="rounded-lg p-3"
                  style={{
                    background: "rgba(55, 65, 81, 0.3)",
                    borderLeft: "4px solid #22d3ee",
                  }}
                >
                  <div className="text-sm text-gray-300 mb-1">ID: {tx.id}</div>
                  <div className="text-sm text-white">
                    {tx.sender} → {tx.receiver}
                  </div>
                  <div className="text-lg font-bold text-green-400">${tx.amount}</div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-gray-500 text-sm" style={{ fontStyle: "italic" }}>
              Genesis Block
            </div>
          )}
        </div>
      </motion.div>

      {/* Arrow to next block */}
      {showArrow && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 + 0.3 }}
          className="ml-4 text-cyan-400"
        >
          <div className="flex items-center">
            <div
              className="w-8"
              style={{
                height: "2px",
                background: "linear-gradient(90deg, #22d3ee, #8b5cf6)",
              }}
            ></div>
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: "8px solid #8b5cf6",
                borderTop: "4px solid transparent",
                borderBottom: "4px solid transparent",
              }}
            ></div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
