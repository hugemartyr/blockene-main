"use client"
import { motion } from "framer-motion"
import { Building, Database, Users, FileText, Server } from "lucide-react"
import useStore from "../../store/useStore"
import BlockCard from "../../components/BlockCard"
import TransactionCard from "../../components/TransactionCard"
import WitnessCard from "../../components/WitnessCard"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function PoliticianPage() {
  const { user, blockchain, witnessData, blockProposals, isLoggedIn } = useStore()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn) return null

  // Mock data for multiple citizen witness lists
  const multipleWitnessLists = [
    {
      citizenId: 5500,
      witnessData: witnessData,
    },
    {
      citizenId: 5501,
      witnessData: {
        ...witnessData,
        approverCitizen: 5501,
        witnessesOfEachTransactions: {
          "confirmed_tx_3:alice:bob:150": [
            {
              signature: "abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567",
              citizen: 5502,
            },
            {
              signature: "def456ghi789jkl012mno345pqr678stu901vwx234yz567abc123",
              citizen: 5503,
            },
          ],
        },
      },
    },
    {
      citizenId: 5504,
      witnessData: {
        ...witnessData,
        approverCitizen: 5504,
        witnessesOfEachTransactions: {
          "confirmed_tx_4:charlie:dave:75": [
            {
              signature: "ghi789jkl012mno345pqr678stu901vwx234yz567abc123def456",
              citizen: 5505,
            },
          ],
        },
      },
    },
  ]

  const allTransactions = blockchain.flatMap((block) => block.data.transactions)
  const totalWitnesses = multipleWitnessLists.reduce(
    (acc, list) => acc + Object.values(list.witnessData.witnessesOfEachTransactions).flat().length,
    0,
  )

  return (
    <div className="min-h-screen bg-gradient-hero py-8">
      <div className="container">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 rounded-full" style={{ background: "rgba(139, 92, 246, 0.2)" }}>
              <Building className="h-8 w-8 text-purple-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Politician Dashboard</h1>
              <p className="text-gray-400">Complete network oversight and management</p>
            </div>
          </div>

          <div
            className="rounded-xl p-4 border"
            style={{
              background: "rgba(31, 41, 55, 0.3)",
              backdropFilter: "blur(8px)",
              borderColor: "rgba(139, 92, 246, 0.3)",
            }}
          >
            <div className="grid grid-cols-1 md-grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{blockchain.length}</div>
                <div className="text-sm text-gray-400">Total Blocks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">{allTransactions.length}</div>
                <div className="text-sm text-gray-400">All Transactions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{totalWitnesses}</div>
                <div className="text-sm text-gray-400">Total Witnesses</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{blockProposals.length}</div>
                <div className="text-sm text-gray-400">Block Proposals</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Complete Blockchain */}
        <section className="mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
          >
            <Server className="h-6 w-6 text-purple-400" />
            <span>Complete Blockchain Network</span>
          </motion.h2>

          <div className="blockchain-container">
            {blockchain.map((block, index) => (
              <BlockCard key={index} block={block} index={index} showArrow={index < blockchain.length - 1} />
            ))}
          </div>
        </section>

        {/* Multiple Witness Lists */}
        <section className="mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
          >
            <Users className="h-6 w-6 text-blue-400" />
            <span>Citizen Witness Lists</span>
          </motion.h2>

          <div className="grid grid-cols-1 lg-grid-cols-2 gap-6">
            {multipleWitnessLists.map((citizenData, citizenIndex) => (
              <motion.div
                key={citizenData.citizenId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: citizenIndex * 0.1 }}
                className="rounded-xl p-6 border"
                style={{
                  background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(37, 99, 235, 0.1))",
                  borderColor: "rgba(96, 165, 250, 0.3)",
                }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-full" style={{ background: "rgba(96, 165, 250, 0.2)" }}>
                    <Users className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Citizen #{citizenData.citizenId}</h3>
                    <p className="text-sm text-gray-400">Witness List</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {Object.entries(citizenData.witnessData.witnessesOfEachTransactions).map(([txKey, witnesses]) => (
                    <div key={txKey}>
                      <h4
                        className="text-sm text-gray-300 mb-2"
                        style={{ fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis" }}
                      >
                        {txKey}
                      </h4>
                      <div className="grid grid-cols-1 gap-2">
                        {witnesses.map((witness, index) => (
                          <WitnessCard key={`${txKey}-${index}`} witness={witness} index={index} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* All Transactions Overview */}
        <section className="mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
          >
            <Database className="h-6 w-6 text-cyan-400" />
            <span>All Network Transactions</span>
          </motion.h2>

          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-4">
            {allTransactions.map((tx, index) => (
              <TransactionCard key={tx.id} transaction={tx} index={index} isConfirmed={true} />
            ))}

            {witnessData.txPool.transactions.map((tx, index) => (
              <TransactionCard
                key={tx.id}
                transaction={tx}
                index={allTransactions.length + index}
                isConfirmed={false}
              />
            ))}
          </div>
        </section>

        {/* Block Proposals */}
        <section>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-white mb-6 flex items-center space-x-2"
          >
            <FileText className="h-6 w-6 text-yellow-400" />
            <span>Pending Block Proposals</span>
          </motion.h2>

          <div className="space-y-6">
            {blockProposals.map((proposal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl p-6 border"
                style={{
                  background: "linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1))",
                  borderColor: "rgba(250, 204, 21, 0.3)",
                }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-full" style={{ background: "rgba(250, 204, 21, 0.2)" }}>
                    <FileText className="h-5 w-5 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Block Proposal #{index + 1}</h3>
                    <p className="text-sm text-gray-400">Awaiting consensus</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <BlockCard block={proposal} index={index} showArrow={false} />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
