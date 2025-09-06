"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { RefreshCw, Plus, Edit, Server } from "lucide-react"
import Button from "./UI/Button"
import Input from "./UI/Input"
import Modal from "./UI/Modal"
import useStore from "../store/useStore"

export default function BlockchainControls() {
  const [port, setPort] = useState("3001")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false)
  const [updateData, setUpdateData] = useState("")
  const [isUpdating, setIsUpdating] = useState(false)

  const { setBlockchain, setWitnessData, setBlockProposals } = useStore()

  const refreshBlockchain = async () => {
    setIsRefreshing(true)
    try {
      const response = await fetch(`/api/blockchain?port=${port}`)
      const result = await response.json()

      if (result.success) {
        // Update store with fresh data
        if (result.data.blockchain) {
          setBlockchain(result.data.blockchain)
        }
        if (result.data.witnessData) {
          setWitnessData(result.data.witnessData)
        }
        if (result.data.blockProposals) {
          setBlockProposals(result.data.blockProposals)
        }

        console.log("Blockchain refreshed successfully")
      } else {
        console.error("Failed to refresh blockchain:", result.error)
      }
    } catch (error) {
      console.error("Error refreshing blockchain:", error)
    } finally {
      setIsRefreshing(false)
    }
  }

  const updateBlockchain = async () => {
    setIsUpdating(true)
    try {
      const parsedData = JSON.parse(updateData)

      const response = await fetch("/api/blockchain", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          port,
          ...parsedData,
        }),
      })

      const result = await response.json()

      if (result.success) {
        console.log(" Blockchain updated successfully")
        setIsUpdateModalOpen(false)
        setUpdateData("")
        // Refresh after update
        await refreshBlockchain()
      } else {
        console.error(" Failed to update blockchain:", result.error)
      }
    } catch (error) {
      console.error(" Error updating blockchain:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  const createTransaction = async () => {
    try {
      const newTransaction = {
        id: `tx_${Date.now()}`,
        sender: "user_001",
        receiver: "user_002",
        amount: Math.floor(Math.random() * 1000),
        timestamp: new Date().toISOString(),
        signature: Math.random().toString(36).substring(2, 15),
      }

      const response = await fetch("/api/blockchain", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          port,
          type: "transaction",
          data: newTransaction,
        }),
      })

      const result = await response.json()

      if (result.success) {
        console.log("✅ Transaction created successfully")
        await refreshBlockchain()
      } else {
        console.error(" Failed to create transaction:", result.error)
      }
    } catch (error) {
      console.error(" Error creating transaction:", error)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <Server className="h-6 w-6 text-accent" />
        <h2 className="text-2xl font-bold text-primary">BLOCKCHAIN CONTROLS</h2>
      </div>

      <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-4 gap-4 mb-6">
        <Input label="Port" value={port} onChange={(e) => setPort(e.target.value)} placeholder="3001" icon={Server} />

        <Button
          variant="primary"
          onClick={refreshBlockchain}
          loading={isRefreshing}
          className="flex items-center space-x-2"
        >
          <RefreshCw className="h-4 w-4" />
          <span>REFRESH</span>
        </Button>

        <Button variant="success" onClick={createTransaction} className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>NEW TX</span>
        </Button>

        <Button variant="accent" onClick={() => setIsUpdateModalOpen(true)} className="flex items-center space-x-2">
          <Edit className="h-4 w-4" />
          <span>UPDATE</span>
        </Button>
      </div>

      <div className="text-sm text-muted">
        <div>
          🔗 Connected to: <span className="text-primary">localhost:{port}</span>
        </div>
        <div>
          ⚡ Status: <span className="text-success">ONLINE</span>
        </div>
      </div>

      {/* Update Modal */}
      <Modal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        title="UPDATE BLOCKCHAIN DATA"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">
              JSON Data (Blockchain/Witness/Proposals)
            </label>
            <textarea
              value={updateData}
              onChange={(e) => setUpdateData(e.target.value)}
              className="input h-64 font-mono text-sm"
              placeholder={`{
  "blockchain": [...],
  "witnessData": {...},
  "blockProposals": [...]
}`}
            />
          </div>

          <div className="flex space-x-3">
            <Button variant="success" onClick={updateBlockchain} loading={isUpdating} className="flex-1">
              UPDATE DATA
            </Button>
            <Button variant="error" onClick={() => setIsUpdateModalOpen(false)} className="flex-1">
              CANCEL
            </Button>
          </div>
        </div>
      </Modal>
    </motion.div>
  )
}
