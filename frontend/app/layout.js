import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "../components/Navbar"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Blockchain Testing Network",
  description: "Test your custom blockchain with advanced network visualization",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-900">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  )
}
