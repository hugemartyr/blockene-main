"use client"
import { motion } from "framer-motion"
import { useState } from "react"

export default function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  className = "",
  ...props
}) {
  const [focused, setFocused] = useState(false)

  return (
    <motion.div
      className={`input-container ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <Icon className="h-5 w-5 text-muted" />
          </div>
        )}

        <input
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder=" "
          className={`input ${Icon ? "pl-12" : ""} ${error ? "border-error" : ""}`}
          {...props}
        />

        {label && (
          <label className={`${Icon ? "left-12" : ""} ${focused || value ? "text-accent" : ""}`}>{label}</label>
        )}
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="text-error text-sm mt-1"
        >
          {error}
        </motion.div>
      )}
    </motion.div>
  )
}
