'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'

interface ImageSelectorProps {
  images: string[]
  onSelect: (selectedImages: string[]) => void
  onCancel: () => void
  isOpen: boolean
}

export default function ImageSelector({ images, onSelect, onCancel, isOpen }: ImageSelectorProps) {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([])

  const toggleImage = (index: number) => {
    if (selectedIndices.includes(index)) {
      setSelectedIndices(selectedIndices.filter(i => i !== index))
    } else if (selectedIndices.length < 3) {
      setSelectedIndices([...selectedIndices, index])
    }
  }

  const handleConfirm = () => {
    if (selectedIndices.length === 3) {
      const selectedImages = selectedIndices.map(index => images[index])
      onSelect(selectedImages)
    }
  }

  const handleRetake = () => {
    setSelectedIndices([])
    onCancel()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-neutral-200">
              <div>
                <h2 className="text-2xl font-display font-bold text-neutral-900">Select Your Best 3 Photos</h2>
                <p className="text-sm text-neutral-600 mt-1">
                  Choose 3 photos to print (Canon printer format)
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-neutral-600">
                  {selectedIndices.length}/3 selected
                </span>
                <button
                  onClick={onCancel}
                  className="p-2 rounded-xl hover:bg-neutral-100 transition-colors"
                >
                  <X className="w-5 h-5 text-neutral-600" />
                </button>
              </div>
            </div>

            {/* Image Grid */}
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                {images.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative group cursor-pointer"
                    onClick={() => toggleImage(index)}
                  >
                    <div className="relative aspect-square bg-neutral-100 rounded-xl overflow-hidden">
                      <img
                        src={image}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Selection overlay */}
                      <div className={`absolute inset-0 transition-all duration-300 ${
                        selectedIndices.includes(index)
                          ? 'bg-primary-500/30 border-4 border-primary-500'
                          : 'bg-black/0 border-4 border-transparent hover:bg-black/10'
                      }`}>
                        {selectedIndices.includes(index) && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-2 right-2 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center"
                          >
                            <Check className="w-5 h-5 text-white" />
                          </motion.div>
                        )}
                      </div>

                      {/* Photo number */}
                      <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1">
                        <span className="text-white text-sm font-medium">#{index + 1}</span>
                      </div>
                    </div>

                    {/* Selection indicator */}
                    <div className={`mt-2 text-center transition-colors ${
                      selectedIndices.includes(index) ? 'text-primary-600' : 'text-neutral-600'
                    }`}>
                      <span className="text-sm font-medium">
                        {selectedIndices.includes(index) ? 'Selected' : 'Click to select'}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex justify-between items-center p-6 border-t border-neutral-200">
              <button
                onClick={handleRetake}
                className="btn-secondary flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Retake All Photos</span>
              </button>

              <div className="flex items-center space-x-3">
                <span className="text-sm text-neutral-600">
                  {selectedIndices.length === 4 ? 'Ready to print!' : `Select ${4 - selectedIndices.length} more`}
                </span>
                
                <button
                  onClick={handleConfirm}
                  disabled={selectedIndices.length !== 3}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    selectedIndices.length === 3
                      ? 'bg-primary-600 hover:bg-primary-700 text-white transform hover:scale-105'
                      : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>Print Selected Photos (3)</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


