"use client"
import { motion } from "framer-motion"
import { ArrowRight, Zap, Shield, Network } from "lucide-react"
import Link from "next/link"
import NetworkGraph from "../components/NetworkGraph"
import useStore from "../store/useStore"

export default function HomePage() {
  const { isLoggedIn, userType } = useStore()

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(6, 182, 212, 0.1), rgba(139, 92, 246, 0.1))" }}
        ></div>

        <div className="relative container">
          <div className="text-center">
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="text-5xl font-bold mb-6">
                <span
                  className="text-cyan-400"
                  style={{
                    background: "linear-gradient(90deg, #22d3ee, #a78bfa, #f472b6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Blockchain
                </span>
                <br />
                <span className="text-white">Testing Network</span>
              </h1>

              <p className="text-xl text-gray-300 mb-8 max-w-3xl" style={{ margin: "0 auto 32px auto" }}>
                Experience the future of decentralized systems. Test your custom blockchain with our advanced network
                visualization and real-time transaction monitoring.
              </p>

              <div className="flex flex-col space-y-4 items-center">
                {!isLoggedIn ? (
                  <Link href="/login" style={{ textDecoration: "none" }}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn btn-primary text-lg flex items-center space-x-2 shadow-2xl"
                    >
                      <span>Enter Network</span>
                      <ArrowRight className="h-5 w-5" />
                    </motion.button>
                  </Link>
                ) : (
                  <Link href={userType === "citizen" ? "/citizen" : "/politician"} style={{ textDecoration: "none" }}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn text-lg flex items-center space-x-2 shadow-2xl"
                      style={{
                        background: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
                        color: "white",
                      }}
                    >
                      <span>Go to Dashboard</span>
                      <ArrowRight className="h-5 w-5" />
                    </motion.button>
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Network Visualization */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Decentralized Network</h2>
            <p className="text-xl text-gray-300 max-w-2xl" style={{ margin: "0 auto" }}>
              Visualize the connection between politician nodes (servers) and citizen nodes (mobile devices) in
              real-time.
            </p>
          </motion.div>

          <NetworkGraph />
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md-grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Experience blazing fast transaction processing with our optimized blockchain network.",
              },
              {
                icon: Shield,
                title: "Secure & Reliable",
                description: "Built with advanced cryptographic security and distributed consensus mechanisms.",
              },
              {
                icon: Network,
                title: "Decentralized",
                description: "True decentralization with multiple politician nodes and citizen participation.",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="card text-center hover-glow transition-all"
              >
                <div className="inline-block p-4 bg-gradient rounded-full mb-6">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
