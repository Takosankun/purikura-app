'use client'

import { motion } from 'framer-motion'
import { Camera, Sparkles } from 'lucide-react'

interface ControlPanelProps {
  onCapture: () => void
  isCapturing: boolean
}

export default function ControlPanel({ onCapture, isCapturing }: ControlPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 text-center"
    >
      {/* Main Capture Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onCapture}
        disabled={isCapturing}
        className={`
          relative w-24 h-24 rounded-full flex items-center justify-center text-white font-semibold text-lg
          transition-all duration-300 shadow-2xl
          ${isCapturing 
            ? 'bg-neutral-400 cursor-not-allowed' 
            : 'bg-gradient-to-br from-primary-500 to-accent-500 hover:from-primary-600 hover:to-accent-600 cursor-pointer'
          }
        `}
      >
        {isCapturing ? (
          <div className="spinner w-8 h-8"></div>
        ) : (
          <>
            <Camera className="w-8 h-8" />
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 rounded-full bg-white/20"
            />
          </>
        )}
      </motion.button>

      {/* Capture Instructions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4"
      >
        <p className="text-neutral-600 text-sm">
          {isCapturing ? 'Get ready...' : 'Click to capture your moment'}
        </p>
      </motion.div>

      {/* Decorative Elements */}
      <div className="mt-8 flex justify-center space-x-2">
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            delay: 0
          }}
        >
          <Sparkles className="w-4 h-4 text-primary-400" />
        </motion.div>
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            delay: 0.5
          }}
        >
          <Sparkles className="w-4 h-4 text-accent-400" />
        </motion.div>
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            delay: 1
          }}
        >
          <Sparkles className="w-4 h-4 text-primary-400" />
        </motion.div>
      </div>
    </motion.div>
  )
}


