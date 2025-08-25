'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Download, Share2, Printer, RotateCcw, Check, Edit3 } from 'lucide-react'
import { useState } from 'react'
import PhotoEditor from './PhotoEditor'

interface PhotoPreviewProps {
  imageData: string
  onRetake: () => void
  onSave: () => void
  onPrint: () => void
  onShare: () => void
}

export default function PhotoPreview({
  imageData,
  onRetake,
  onSave,
  onPrint,
  onShare
}: PhotoPreviewProps) {
  const [isSaving, setIsSaving] = useState(false)
  const [isPrinting, setIsPrinting] = useState(false)
  const [isSharing, setIsSharing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [printed, setPrinted] = useState(false)
  const [shared, setShared] = useState(false)
  const [isEditorOpen, setIsEditorOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(imageData)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await onSave()
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (error) {
      console.error('Save failed:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const handlePrint = async () => {
    setIsPrinting(true)
    try {
      await onPrint()
      setPrinted(true)
      setTimeout(() => setPrinted(false), 2000)
    } catch (error) {
      console.error('Print failed:', error)
    } finally {
      setIsPrinting(false)
    }
  }

  const handleShare = async () => {
    setIsSharing(true)
    try {
      await onShare()
      setShared(true)
      setTimeout(() => setShared(false), 2000)
    } catch (error) {
      console.error('Share failed:', error)
    } finally {
      setIsSharing(false)
    }
  }

  const handleEdit = () => {
    setIsEditorOpen(true)
  }

  const handleEditSave = (editedImageData: string) => {
    setCurrentImage(editedImageData)
    setIsEditorOpen(false)
  }

  const handleEditCancel = () => {
    setIsEditorOpen(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="w-full max-w-4xl mx-auto"
    >
      {/* Photo Display */}
      <div className="relative aspect-video bg-neutral-900 rounded-2xl overflow-hidden camera-preview mb-6">
        <img
          src={currentImage}
          alt="Captured photo"
          className="w-full h-full object-cover"
        />
        
        {/* Success overlay */}
        <AnimatePresence>
          {saved && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-green-500/20 backdrop-blur-sm flex items-center justify-center"
            >
              <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                <Check className="w-6 h-6 text-green-600" />
                <span className="text-green-800 font-semibold">Photo Saved!</span>
              </div>
            </motion.div>
          )}
          
          {printed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-blue-500/20 backdrop-blur-sm flex items-center justify-center"
            >
              <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                <Printer className="w-6 h-6 text-blue-600" />
                <span className="text-blue-800 font-semibold">Sent to Printer!</span>
              </div>
            </motion.div>
          )}
          
          {shared && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-purple-500/20 backdrop-blur-sm flex items-center justify-center"
            >
              <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                <Share2 className="w-6 h-6 text-purple-600" />
                <span className="text-purple-800 font-semibold">Shared Successfully!</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRetake}
          className="btn-secondary flex items-center justify-center space-x-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Retake</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleEdit}
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2"
        >
          <Edit3 className="w-5 h-5" />
          <span>Edit</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          disabled={isSaving}
          className="btn-primary flex items-center justify-center space-x-2"
        >
          {isSaving ? (
            <div className="spinner w-5 h-5"></div>
          ) : (
            <Download className="w-5 h-5" />
          )}
          <span>{isSaving ? 'Saving...' : 'Save'}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePrint}
          disabled={isPrinting}
          className="btn-accent flex items-center justify-center space-x-2"
        >
          {isPrinting ? (
            <div className="spinner w-5 h-5"></div>
          ) : (
            <Printer className="w-5 h-5" />
          )}
          <span>{isPrinting ? 'Printing...' : 'Print'}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleShare}
          disabled={isSharing}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-2"
        >
          {isSharing ? (
            <div className="spinner w-5 h-5"></div>
          ) : (
            <Share2 className="w-5 h-5" />
          )}
          <span>{isSharing ? 'Sharing...' : 'Share'}</span>
        </motion.button>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 text-center">
        <p className="text-neutral-600 text-sm">
          Your photo is ready! Choose an action above or take another photo.
        </p>
      </div>

      {/* Photo Editor */}
      <PhotoEditor
        imageData={currentImage}
        onSave={handleEditSave}
        onCancel={handleEditCancel}
        isOpen={isEditorOpen}
      />
    </motion.div>
  )
}
