"use client"
import { motion } from "framer-motion"
import { Smartphone, ArrowRight, Clock, Users } from "lucide-react"
import useStore from "../../store/useStore"
import BlockCard from "../../components/BlockCard"
import TransactionCard from "../../components/TransactionCard"
import WitnessCard from "../../components/WitnessCard"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function CitizenPage() {
  const { user, blockchain, witnessData, blockProposals, isLoggedIn } = useStore()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn) return null

  const allTransactions = blockchain.flatMap((block) => block.data.transactions)
  const pendingTransactions = witnessData.txPool.transactions
  const witnessEntries = Object.entries(witnessData.witnessesOfEachTransactions)

  return (
    <div className="min-h-screen bg-gradient-hero py-8">
      <div className="container">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full" style={{ background: "rgba(16, 185, 129, 0.2)" }}>
              <Smartphone className="h-8 w-8 text-green-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Citizen Dashboard</h1>
              <p className="text-gray-400">Your personal blockchain view</p>
            </div>
          </div>

          <div
            className="rounded-xl p-4 border"
            style={{
              background: "rgba(31, 41, 55, 0.3)",
              backdropFilter: "blur(8px)",
              borderColor: "rgba(16, 185, 129, 0.3)",
            }}
          >
            <div className="grid grid-cols-1 md-grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{blockchain.length}</div>
                <div className="text-sm text-gray-400">Blocks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">{allTransactions.length}</div>
                <div className="text-sm text-gray-400">Confirmed Transactions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{pendingTransactions.length}</div>
                <div className="text-sm text-gray-400">Pending Transactions</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Blockchain Visualization */}
        <section className="mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
          >
            <div className="w-1 h-8 rounded" style={{ background: "linear-gradient(180deg, #22d3ee, #8b5cf6)" }}></div>
            <span>Your Blockchain</span>
          </motion.h2>

          <div className="blockchain-container">
            {blockchain.map((block, index) => (
              <BlockCard key={index} block={block} index={index} showArrow={index < blockchain.length - 1} />
            ))}
          </div>
        </section>

        {/* Transactions and Witnesses */}
        <div className="grid grid-cols-1 lg-grid-cols-2 gap-8 mb-12">
          {/* Transactions Section */}
          <section>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
            >
              <Clock className="h-6 w-6 text-cyan-400" />
              <span>Transactions</span>
            </motion.h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-green-400 mb-3">Confirmed</h3>
                <div className="space-y-3">
                  {allTransactions.map((tx, index) => (
                    <TransactionCard key={tx.id} transaction={tx} index={index} isConfirmed={true} />
                  ))}
                </div>
              </div>

              {pendingTransactions.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-yellow-400 mb-3">Pending</h3>
                  <div className="space-y-3">
                    {pendingTransactions.map((tx, index) => (
                      <TransactionCard key={tx.id} transaction={tx} index={index} isConfirmed={false} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Witnesses Section */}
          <section>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
            >
              <Users className="h-6 w-6 text-blue-400" />
              <span>Witnesses</span>
            </motion.h2>

            <div className="space-y-6">
              {witnessEntries.map(([txKey, witnesses], txIndex) => (
                <div key={txKey}>
                  <h3 className="text-sm font-medium text-gray-300 mb-3" style={{ fontFamily: "monospace" }}>
                    {txKey}
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {witnesses.map((witness, index) => (
                      <WitnessCard key={`${txKey}-${index}`} witness={witness} index={index} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Block Proposals */}
        <section>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
          >
            <div className="w-1 h-8 rounded" style={{ background: "linear-gradient(180deg, #facc15, #f97316)" }}></div>
            <span>Block Proposals</span>
          </motion.h2>

          <div className="space-y-8">
            {blockProposals.map((proposal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-4"
              >
                <div className="text-yellow-400 font-semibold">Proposal #{index + 1}</div>
                <ArrowRight className="h-5 w-5 text-yellow-400" />
                <BlockCard block={proposal} index={index} showArrow={false} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
