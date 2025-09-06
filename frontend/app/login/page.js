"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Key, Smartphone, Building } from "lucide-react"
import useStore from "../../store/useStore"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState("citizen")
  const [publicKey, setPublicKey] = useState("")
  const [privateKey, setPrivateKey] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const { login } = useStore()
  const router = useRouter()

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!publicKey || !privateKey) return

    setIsLoading(true)

    // Simulate authentication delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    login(activeTab, publicKey, privateKey)
    router.push(activeTab === "citizen" ? "/citizen" : "/politician")
  }

  const generateKeys = () => {
    const randomKey = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    setPublicKey(randomKey())
    setPrivateKey(randomKey())
  }

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-block p-4 bg-gradient rounded-full mb-4"
          >
            <Key className="h-8 w-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-cyan-400">Blockchain Access</h1>
          <p className="text-gray-400 mt-2">Enter your credentials to access the network</p>
        </div>

        {/* Tab Selector */}
        <div
          className="rounded-xl p-1 mb-6 border border-gray-700"
          style={{ background: "rgba(31, 41, 55, 0.5)", backdropFilter: "blur(8px)" }}
        >
          <div className="grid grid-cols-2 gap-1">
            {["citizen", "politician"].map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all ${
                  activeTab === tab ? "bg-gradient text-white shadow-lg" : "text-gray-400"
                }`}
                style={{
                  background: activeTab === tab ? "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)" : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== tab) {
                    e.target.style.background = "rgba(55, 65, 81, 0.5)"
                    e.target.style.color = "white"
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab) {
                    e.target.style.background = "transparent"
                    e.target.style.color = "#9ca3af"
                  }
                }}
              >
                {tab === "citizen" ? <Smartphone className="h-4 w-4" /> : <Building className="h-4 w-4" />}
                <span style={{ textTransform: "capitalize" }}>{tab}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Login Form */}
        <motion.form
          key={activeTab}
          initial={{ opacity: 0, x: activeTab === "citizen" ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          onSubmit={handleLogin}
          className="card space-y-6"
          style={{ background: "rgba(31, 41, 55, 0.3)", backdropFilter: "blur(8px)" }}
        >
          <div className="text-center mb-4">
            <div
              className={`inline-block p-3 rounded-full`}
              style={{
                background: activeTab === "citizen" ? "rgba(16, 185, 129, 0.2)" : "rgba(139, 92, 246, 0.2)",
              }}
            >
              {activeTab === "citizen" ? (
                <Smartphone className={`h-6 w-6 ${activeTab === "citizen" ? "text-green-400" : "text-purple-400"}`} />
              ) : (
                <Building className={`h-6 w-6 ${activeTab === "citizen" ? "text-green-400" : "text-purple-400"}`} />
              )}
            </div>
            <h3 className="text-lg font-semibold text-white mt-2" style={{ textTransform: "capitalize" }}>
              {activeTab} Login
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Public Key</label>
              <input
                type="text"
                value={publicKey}
                onChange={(e) => setPublicKey(e.target.value)}
                className="input"
                placeholder="Enter your public key"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Private Key</label>
              <input
                type="password"
                value={privateKey}
                onChange={(e) => setPrivateKey(e.target.value)}
                className="input"
                placeholder="Enter your private key"
                required
              />
            </div>
          </div>

          <div className="flex space-x-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={generateKeys}
              className="btn btn-secondary flex-1"
            >
              Generate Keys
            </motion.button>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading || !publicKey || !privateKey}
              className="btn btn-primary flex-1"
              style={{
                opacity: isLoading || !publicKey || !privateKey ? 0.5 : 1,
                cursor: isLoading || !publicKey || !privateKey ? "not-allowed" : "pointer",
              }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div
                    className="w-4 h-4 border-2 border-white rounded-full animate-spin"
                    style={{ borderTopColor: "transparent" }}
                  ></div>
                  <span>Connecting...</span>
                </div>
              ) : (
                "Access Network"
              )}
            </motion.button>
          </div>
        </motion.form>
      </motion.div>
    </div>
  )
}
