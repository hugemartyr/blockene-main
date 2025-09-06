"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { LogOut, Menu, X, Zap } from "lucide-react"
import useStore from "../store/useStore"
import Link from "next/link"

export default function Navbar() {
  const { user, userType, logout } = useStore()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className="navbar">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              className="p-2 bg-gradient rounded-lg"
            >
              <Zap className="h-6 w-6 text-white" />
            </motion.div>
            <span className="text-xl font-bold text-cyan-400">BlockChain Tester</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden-mobile">
            <div className="flex items-center space-x-4">
              <Link
                href="/"
                className="text-gray-300 px-3 py-2 rounded text-sm font-medium transition-colors"
                style={{ textDecoration: "none" }}
                onMouseEnter={(e) => (e.target.style.color = "#22d3ee")}
                onMouseLeave={(e) => (e.target.style.color = "#d1d5db")}
              >
                Home
              </Link>
              {user && (
                <>
                  <Link
                    href={userType === "citizen" ? "/citizen" : "/politician"}
                    className="text-gray-300 px-3 py-2 rounded text-sm font-medium transition-colors"
                    style={{ textDecoration: "none" }}
                    onMouseEnter={(e) => (e.target.style.color = "#22d3ee")}
                    onMouseLeave={(e) => (e.target.style.color = "#d1d5db")}
                  >
                    Dashboard
                  </Link>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-400">
                      {userType === "citizen" ? "📱" : "🏛️"} {userType}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleLogout}
                      className="btn btn-danger text-sm"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      <span>Logout</span>
                    </motion.button>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="block md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: isOpen ? "white" : "#9ca3af",
              }}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-gray-800"
          style={{ display: "block" }}
        >
          <div className="px-4 py-3 space-y-2">
            <Link
              href="/"
              className="text-gray-300 block px-3 py-2 rounded text-base font-medium"
              style={{ textDecoration: "none" }}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            {user && (
              <>
                <Link
                  href={userType === "citizen" ? "/citizen" : "/politician"}
                  className="text-gray-300 block px-3 py-2 rounded text-base font-medium"
                  style={{ textDecoration: "none" }}
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-red-400 block px-3 py-2 rounded text-base font-medium w-full text-left"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
