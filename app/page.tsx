'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Download, Share2, Printer, RotateCcw, Settings, Fullscreen, Minimize2 } from 'lucide-react'
import CameraComponent from '@/components/CameraComponent'
import CountdownOverlay from '@/components/CountdownOverlay'
import PhotoPreview from '@/components/PhotoPreview'
import ImageSelector from '@/components/ImageSelector'
import SettingsModal from '@/components/SettingsModal'
import { useFullscreen } from '@/hooks/useFullscreen'

export default function Home() {
  const [isCapturing, setIsCapturing] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [isMultiShot, setIsMultiShot] = useState(false)
  const [multiShotImages, setMultiShotImages] = useState<string[]>([])
  const [currentShot, setCurrentShot] = useState(0)
  const [totalShots, setTotalShots] = useState(5)
  const [selectedImages, setSelectedImages] = useState<number[]>([])
  const [showImageSelector, setShowImageSelector] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const { toggleFullscreen } = useFullscreen()

  const handleCapture = async () => {
    setIsCapturing(true)
    
    // Countdown: 1, 2, 3, then capture
    for (let i = 1; i <= 3; i++) {
      setCountdown(i)
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
    
    setCountdown(0)
    // Capture will be handled by CameraComponent
  }

  const handleMultiShot = async () => {
    setIsCapturing(true)
    setMultiShotImages([])
    
    // Take 5 photos with countdown between each
    for (let shot = 0; shot < totalShots; shot++) {
      setCurrentShot(shot + 1)
      
      // Countdown for each shot
      for (let i = 1; i <= 3; i++) {
        setCountdown(i)
        await new Promise(resolve => setTimeout(resolve, 1000))
      }
      
      setCountdown(0)
      
      // Trigger photo capture
      // The actual capture will be handled by CameraComponent
      await new Promise(resolve => setTimeout(resolve, 1000))
    }
    
    setIsCapturing(false)
    setCurrentShot(0)
  }

  const handlePhotoCaptured = (imageData: string) => {
    if (isMultiShot) {
      const newImages = [...multiShotImages, imageData]
      setMultiShotImages(newImages)
      
      // If we have all 5 photos, show the image selector
      if (newImages.length === totalShots) {
        setShowImageSelector(true)
        setIsCapturing(false)
      }
    } else {
      setCapturedImage(imageData)
      setIsCapturing(false)
    }
  }

  const handleImageSelection = async (selectedImages: string[]) => {
    // Create a canvas to combine the 3 selected images
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    if (!ctx) return
    
    // Set canvas size for 3-image layout (1200x800) - perfect for Canon printers
    canvas.width = 1200
    canvas.height = 800
    
    // Load all selected images
    const loadedImages = await Promise.all(
      selectedImages.map(src => {
        return new Promise<HTMLImageElement>((resolve) => {
          const img = new Image()
          img.onload = () => resolve(img)
          img.src = src
        })
      })
    )
    
    // Draw images in 3-image layout (top row: 2 images, bottom row: 1 centered)
    const topImageWidth = 600
    const topImageHeight = 400
    const bottomImageWidth = 600
    const bottomImageHeight = 400
    
    loadedImages.forEach((img, index) => {
      let x, y, imageWidth, imageHeight
      
      if (index < 2) {
        // Top row: 2 images side by side
        x = index * topImageWidth
        y = 0
        imageWidth = topImageWidth
        imageHeight = topImageHeight
      } else {
        // Bottom row: 1 image centered
        x = (canvas.width - bottomImageWidth) / 2
        y = topImageHeight
        imageWidth = bottomImageWidth
        imageHeight = bottomImageHeight
      }
      
      // Draw image maintaining aspect ratio
      const scale = Math.min(imageWidth / img.width, imageHeight / img.height)
      const scaledWidth = img.width * scale
      const scaledHeight = img.height * scale
      const offsetX = x + (imageWidth - scaledWidth) / 2
      const offsetY = y + (imageHeight - scaledHeight) / 2
      
      ctx.drawImage(img, offsetX, offsetY, scaledWidth, scaledHeight)
    })
    
    // Convert to data URL
    const combinedImage = canvas.toDataURL('image/jpeg', 0.9)
    setCapturedImage(combinedImage)
    setShowImageSelector(false)
    setSelectedImages([])
    setMultiShotImages([])
  }

  const handleImageSelectorCancel = () => {
    setShowImageSelector(false)
    setSelectedImages([])
    setMultiShotImages([])
    setIsCapturing(false)
  }

  const handleRetake = () => {
    setCapturedImage(null)
  }

  const handleSave = async () => {
    if (!capturedImage) return
    
    try {
      const response = await fetch('/api/save-photo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageData: capturedImage }),
      })
      
      if (response.ok) {
        console.log('Photo saved successfully')
      }
    } catch (error) {
      console.error('Error saving photo:', error)
    }
  }

  const handlePrint = async () => {
    if (!capturedImage) return
    
    try {
      const response = await fetch('/api/print-photo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageData: capturedImage }),
      })
      
      if (response.ok) {
        console.log('Photo sent to printer')
      }
    } catch (error) {
      console.error('Error printing photo:', error)
    }
  }

  const handleShare = async () => {
    if (!capturedImage) return
    
    try {
      const response = await fetch('/api/share-photo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageData: capturedImage }),
      })
      
      if (response.ok) {
        const { shareUrl, qrCode } = await response.json()
        console.log('Share URL:', shareUrl)
        // You can display the QR code or share URL here
      }
    } catch (error) {
      console.error('Error sharing photo:', error)
    }
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 ${isFullscreen ? 'fullscreen' : ''}`}>
      {/* Header */}
      <header className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-primary-900">PhotoBooth Pro</h1>
                <p className="text-sm text-neutral-600">Capture your moments</p>
              </div>
            </motion.div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Multi-shot toggle */}
            <button
              onClick={() => setIsMultiShot(!isMultiShot)}
              className={`p-3 rounded-xl backdrop-blur-sm transition-all duration-300 shadow-lg hover:shadow-xl ${
                isMultiShot 
                  ? 'bg-accent-500/80 hover:bg-accent-600/80 text-white' 
                  : 'bg-white/80 hover:bg-white text-neutral-600'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">5→3 Photos</span>
              </div>
            </button>
            
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-3 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Settings className="w-5 h-5 text-neutral-600" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-3 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {isFullscreen ? (
                <Minimize2 className="w-5 h-5 text-neutral-600" />
              ) : (
                <Fullscreen className="w-5 h-5 text-neutral-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-6xl w-full">
          <AnimatePresence mode="wait">
            {capturedImage ? (
              <PhotoPreview
                key="preview"
                imageData={capturedImage}
                onRetake={handleRetake}
                onSave={handleSave}
                onPrint={handlePrint}
                onShare={handleShare}
              />
            ) : (
              <div key="camera" className="relative">
                <CameraComponent
                  onPhotoCaptured={handlePhotoCaptured}
                  isCapturing={isCapturing}
                  onCapture={isMultiShot ? handleMultiShot : handleCapture}
                  isMultiShot={isMultiShot}
                  currentShot={currentShot}
                  totalShots={totalShots}
                />
                
                {countdown > 0 && (
                  <CountdownOverlay count={countdown} />
                )}
                

              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Image Selector */}
      <ImageSelector
        images={multiShotImages}
        onSelect={handleImageSelection}
        onCancel={handleImageSelectorCancel}
        isOpen={showImageSelector}
      />
    </div>
  )
}
