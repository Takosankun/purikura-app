'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  RotateCcw, 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  Crop, 
  Palette, 
  Sparkles, 
  Download, 
  X,
  Sliders,
  Image as ImageIcon,
  Smile,
  Heart,
  Star,
  Zap,
  Filter,
  Frame,
  PenTool,
  Type,
  Eraser,
  Undo,
  Redo,
  Save,
  Printer
} from 'lucide-react'

interface PhotoEditorProps {
  imageData: string
  onSave: (editedImageData: string) => void
  onCancel: () => void
  isOpen: boolean
}

interface DrawingPoint {
  x: number
  y: number
  pressure?: number
}

interface DrawingStroke {
  points: DrawingPoint[]
  color: string
  size: number
  tool: string
}

export default function PhotoEditor({ imageData, onSave, onCancel, isOpen }: PhotoEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [editedImage, setEditedImage] = useState<string>(imageData)
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawingStrokes, setDrawingStrokes] = useState<DrawingStroke[]>([])
  const [currentStroke, setCurrentStroke] = useState<DrawingStroke | null>(null)
  const [undoStack, setUndoStack] = useState<DrawingStroke[][]>([])
  const [redoStack, setRedoStack] = useState<DrawingStroke[][]>([])

  // Drawing tools
  const [selectedTool, setSelectedTool] = useState('normal')
  const [brushSize, setBrushSize] = useState(3)
  const [brushColor, setBrushColor] = useState('#FF6B9D')
  const [textInput, setTextInput] = useState('')
  const [textPosition, setTextPosition] = useState({ x: 100, y: 100 })
  const [showTextInput, setShowTextInput] = useState(false)

  // Filters and adjustments
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    sepia: 0,
    hue: 0,
    warmth: 0
  })
  const [rotation, setRotation] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [activeTab, setActiveTab] = useState('draw')
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null)
  const [selectedFrame, setSelectedFrame] = useState<string | null>(null)
  const [stickerPosition, setStickerPosition] = useState({ x: 100, y: 100 })
  const [frameOpacity, setFrameOpacity] = useState(100)

  // Update editedImage when imageData changes
  useEffect(() => {
    setEditedImage(imageData)
  }, [imageData])

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      applyFiltersAndDrawings()
    }
  }, [filters, rotation, zoom, isOpen, editedImage, drawingStrokes])

  const applyFiltersAndDrawings = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Create a new image to apply filters
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        // Set canvas size
        canvas.width = img.width
        canvas.height = img.height

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Apply rotation and zoom
        ctx.save()
        ctx.translate(canvas.width / 2, canvas.height / 2)
        ctx.rotate((rotation * Math.PI) / 180)
        ctx.scale(zoom, zoom)
        ctx.drawImage(img, -img.width / 2, -img.height / 2)
        ctx.restore()

        // Apply filters
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imageData.data

        for (let i = 0; i < data.length; i += 4) {
          // Brightness
          data[i] = Math.min(255, data[i] * (filters.brightness / 100))
          data[i + 1] = Math.min(255, data[i + 1] * (filters.brightness / 100))
          data[i + 2] = Math.min(255, data[i + 2] * (filters.brightness / 100))

          // Contrast
          const factor = (259 * (filters.contrast + 255)) / (255 * (259 - filters.contrast))
          data[i] = Math.min(255, Math.max(0, factor * (data[i] - 128) + 128))
          data[i + 1] = Math.min(255, Math.max(0, factor * (data[i + 1] - 128) + 128))
          data[i + 2] = Math.min(255, Math.max(0, factor * (data[i + 2] - 128) + 128))

          // Saturation
          const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
          data[i] = gray + (filters.saturation / 100) * (data[i] - gray)
          data[i + 1] = gray + (filters.saturation / 100) * (data[i + 1] - gray)
          data[i + 2] = gray + (filters.saturation / 100) * (data[i + 2] - gray)

          // Sepia
          if (filters.sepia > 0) {
            const r = data[i]
            const g = data[i + 1]
            const b = data[i + 2]
            data[i] = Math.min(255, (r * 0.393) + (g * 0.769) + (b * 0.189))
            data[i + 1] = Math.min(255, (r * 0.349) + (g * 0.686) + (b * 0.168))
            data[i + 2] = Math.min(255, (r * 0.272) + (g * 0.534) + (b * 0.131))
          }

          // Hue rotation
          if (filters.hue !== 0) {
            const hue = filters.hue * Math.PI / 180
            const cos = Math.cos(hue)
            const sin = Math.sin(hue)
            const r = data[i]
            const g = data[i + 1]
            const b = data[i + 2]
            data[i] = r * cos - g * sin
            data[i + 1] = r * sin + g * cos
            data[i + 2] = b
          }

          // Warmth
          if (filters.warmth !== 0) {
            data[i] = Math.min(255, data[i] + filters.warmth)
            data[i + 2] = Math.max(0, data[i + 2] - filters.warmth)
          }
        }

        ctx.putImageData(imageData, 0, 0)

        // Draw all strokes
        drawingStrokes.forEach(stroke => {
          drawStroke(ctx, stroke)
        })

        // Draw text
        if (textInput && showTextInput) {
          ctx.font = `${brushSize * 5}px Arial`
          ctx.fillStyle = brushColor
          ctx.fillText(textInput, textPosition.x, textPosition.y)
        }

      } catch (error) {
        console.error('Error applying filters:', error)
      }
    }
    img.onerror = () => {
      console.error('Error loading image')
    }
    img.src = editedImage
  }

  const drawStroke = (ctx: CanvasRenderingContext2D, stroke: DrawingStroke) => {
    if (stroke.points.length < 2) return

    ctx.strokeStyle = stroke.color
    ctx.lineWidth = stroke.size
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    // Apply tool-specific effects
    switch (stroke.tool) {
      case 'neon':
        ctx.shadowColor = stroke.color
        ctx.shadowBlur = 10
        break
      case 'crayon':
        ctx.globalAlpha = 0.7
        break
      case 'gradient':
        const gradient = ctx.createLinearGradient(
          stroke.points[0].x, stroke.points[0].y,
          stroke.points[stroke.points.length - 1].x, stroke.points[stroke.points.length - 1].y
        )
        gradient.addColorStop(0, stroke.color)
        gradient.addColorStop(1, '#FFB6C1')
        ctx.strokeStyle = gradient
        break
      default:
        break
    }

    ctx.beginPath()
    ctx.moveTo(stroke.points[0].x, stroke.points[0].y)
    
    for (let i = 1; i < stroke.points.length; i++) {
      ctx.lineTo(stroke.points[i].x, stroke.points[i].y)
    }
    
    ctx.stroke()
    
    // Reset effects
    ctx.shadowBlur = 0
    ctx.globalAlpha = 1
  }

  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    
    const rect = canvas.getBoundingClientRect()
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    }
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (activeTab !== 'draw') return
    
    setIsDrawing(true)
    const pos = getMousePos(e)
    const newStroke: DrawingStroke = {
      points: [pos],
      color: brushColor,
      size: brushSize,
      tool: selectedTool
    }
    setCurrentStroke(newStroke)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentStroke) return
    
    const pos = getMousePos(e)
    const updatedStroke = {
      ...currentStroke,
      points: [...currentStroke.points, pos]
    }
    setCurrentStroke(updatedStroke)
  }

  const handleMouseUp = () => {
    if (!isDrawing || !currentStroke) return
    
    setIsDrawing(false)
    const newStrokes = [...drawingStrokes, currentStroke]
    setDrawingStrokes(newStrokes)
    setUndoStack([...undoStack, drawingStrokes])
    setRedoStack([])
    setCurrentStroke(null)
  }

  const handleUndo = () => {
    if (undoStack.length === 0) return
    
    const newUndoStack = [...undoStack]
    const previousState = newUndoStack.pop()!
    setRedoStack([...redoStack, drawingStrokes])
    setDrawingStrokes(previousState)
    setUndoStack(newUndoStack)
  }

  const handleRedo = () => {
    if (redoStack.length === 0) return
    
    const newRedoStack = [...redoStack]
    const nextState = newRedoStack.pop()!
    setUndoStack([...undoStack, drawingStrokes])
    setDrawingStrokes(nextState)
    setRedoStack(newRedoStack)
  }

  const handleClear = () => {
    setUndoStack([...undoStack, drawingStrokes])
    setDrawingStrokes([])
    setRedoStack([])
  }

  const handleSave = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const finalImage = canvas.toDataURL('image/jpeg', 0.9)
    onSave(finalImage)
  }

  const drawingTools = [
    { id: 'normal', name: 'ノーマル', icon: PenTool },
    { id: 'neon', name: 'ネオン', icon: Zap },
    { id: 'crayon', name: 'クレヨン', icon: Palette },
    { id: 'gradient', name: 'グラデ', icon: Sparkles },
    { id: 'text', name: '文字', icon: Type },
    { id: 'eraser', name: '消しゴム', icon: Eraser }
  ]

  const colors = [
    '#FF6B9D', '#FFB6C1', '#FF69B4', '#FF1493', '#DC143C',
    '#FF4500', '#FFA500', '#FFD700', '#FFFF00', '#ADFF2F',
    '#32CD32', '#00FF00', '#00CED1', '#00BFFF', '#1E90FF',
    '#4169E1', '#8A2BE2', '#9370DB', '#DDA0DD', '#FFC0CB',
    '#FFFFFF', '#F5F5DC', '#D3D3D3', '#A9A9A9', '#000000'
  ]

  const stickers = [
    { id: 'heart', name: 'ハート', icon: Heart },
    { id: 'star', name: '星', icon: Star },
    { id: 'smile', name: '笑顔', icon: Smile },
    { id: 'sparkle', name: 'キラキラ', icon: Sparkles }
  ]

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-7xl h-full max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-200">
          <h2 className="text-xl font-bold text-neutral-800">写真編集</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleUndo}
              disabled={undoStack.length === 0}
              className="p-2 rounded-lg hover:bg-neutral-100 disabled:opacity-50"
            >
              <Undo className="w-5 h-5" />
            </button>
            <button
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              className="p-2 rounded-lg hover:bg-neutral-100 disabled:opacity-50"
            >
              <Redo className="w-5 h-5" />
            </button>
            <button
              onClick={handleClear}
              className="p-2 rounded-lg hover:bg-neutral-100"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <button
              onClick={handleSave}
              className="btn-primary"
            >
              <Save className="w-4 h-4 mr-2" />
              保存
            </button>
            <button
              onClick={onCancel}
              className="p-2 rounded-lg hover:bg-neutral-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Main Canvas Area */}
          <div className="flex-1 flex items-center justify-center p-4 bg-neutral-50">
            <div className="relative">
              <canvas
                ref={canvasRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                className="max-w-full max-h-full border border-neutral-300 rounded-lg cursor-crosshair"
                style={{ touchAction: 'none' }}
              />
              {isDrawing && (
                <div className="absolute inset-0 pointer-events-none">
                  <div
                    className="absolute w-4 h-4 rounded-full border-2 border-white shadow-lg"
                    style={{
                      left: currentStroke?.points[currentStroke.points.length - 1]?.x - 8,
                      top: currentStroke?.points[currentStroke.points.length - 1]?.y - 8,
                      backgroundColor: brushColor
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Editing Tools */}
          <div className="w-80 bg-white border-l border-neutral-200 flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-neutral-200">
              {[
                { id: 'draw', name: 'ペンメニュー', icon: PenTool },
                { id: 'stickers', name: 'あしらい', icon: Heart },
                { id: 'adjust', name: '調整', icon: Sliders },
                { id: 'filters', name: 'フィルター', icon: Filter },
                { id: 'frames', name: 'フレーム', icon: Frame }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 p-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-neutral-600 hover:text-neutral-800'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-4">
              <AnimatePresence mode="wait">
                {activeTab === 'draw' && (
                  <motion.div
                    key="draw"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {/* Drawing Tools */}
                    <div>
                      <h3 className="text-sm font-semibold text-neutral-800 mb-3">ペンツール</h3>
                      <div className="grid grid-cols-3 gap-2">
                        {drawingTools.map(tool => (
                          <button
                            key={tool.id}
                            onClick={() => setSelectedTool(tool.id)}
                            className={`p-3 rounded-lg border-2 transition-all ${
                              selectedTool === tool.id
                                ? 'border-primary-500 bg-primary-50 text-primary-600'
                                : 'border-neutral-200 hover:border-neutral-300'
                            }`}
                          >
                            <tool.icon className="w-5 h-5 mx-auto mb-1" />
                            <span className="text-xs">{tool.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Brush Size */}
                    <div>
                      <h3 className="text-sm font-semibold text-neutral-800 mb-3">サイズ</h3>
                      <div className="flex items-center space-x-2">
                        {[1, 3, 5, 8, 12].map(size => (
                          <button
                            key={size}
                            onClick={() => setBrushSize(size)}
                            className={`w-8 h-8 rounded-full border-2 transition-all ${
                              brushSize === size
                                ? 'border-primary-500 bg-primary-500'
                                : 'border-neutral-300 bg-neutral-100'
                            }`}
                            style={{ backgroundColor: brushSize === size ? brushColor : undefined }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Colors */}
                    <div>
                      <h3 className="text-sm font-semibold text-neutral-800 mb-3">カラー</h3>
                      <div className="grid grid-cols-6 gap-2">
                        {colors.map(color => (
                          <button
                            key={color}
                            onClick={() => setBrushColor(color)}
                            className={`w-8 h-8 rounded-lg border-2 transition-all ${
                              brushColor === color
                                ? 'border-primary-500 scale-110'
                                : 'border-neutral-300 hover:scale-105'
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Text Input */}
                    {selectedTool === 'text' && (
                      <div>
                        <h3 className="text-sm font-semibold text-neutral-800 mb-3">文字</h3>
                        <input
                          type="text"
                          value={textInput}
                          onChange={(e) => setTextInput(e.target.value)}
                          placeholder="テキストを入力..."
                          className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                        <button
                          onClick={() => setShowTextInput(!showTextInput)}
                          className="mt-2 w-full btn-secondary"
                        >
                          {showTextInput ? '文字を消す' : '文字を追加'}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'stickers' && (
                  <motion.div
                    key="stickers"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-neutral-800 mb-3">ステッカー</h3>
                      <div className="grid grid-cols-4 gap-3">
                        {stickers.map(sticker => (
                          <button
                            key={sticker.id}
                            onClick={() => setSelectedSticker(sticker.id)}
                            className={`p-4 rounded-lg border-2 transition-all ${
                              selectedSticker === sticker.id
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-neutral-200 hover:border-neutral-300'
                            }`}
                          >
                            <sticker.icon className="w-8 h-8 mx-auto text-primary-600" />
                            <span className="text-xs text-center block mt-1">{sticker.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'adjust' && (
                  <motion.div
                    key="adjust"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {[
                      { key: 'brightness', label: '明度', min: 0, max: 200 },
                      { key: 'contrast', label: 'コントラスト', min: 0, max: 200 },
                      { key: 'saturation', label: '彩度', min: 0, max: 200 }
                    ].map(adjustment => (
                      <div key={adjustment.key}>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-sm font-medium text-neutral-700">
                            {adjustment.label}
                          </label>
                          <span className="text-sm text-neutral-500">
                            {filters[adjustment.key as keyof typeof filters]}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={adjustment.min}
                          max={adjustment.max}
                          value={filters[adjustment.key as keyof typeof filters]}
                          onChange={(e) => setFilters({
                            ...filters,
                            [adjustment.key]: parseInt(e.target.value)
                          })}
                          className="w-full"
                        />
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'filters' && (
                  <motion.div
                    key="filters"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    {[
                      { key: 'sepia', label: 'セピア', min: 0, max: 100 },
                      { key: 'hue', label: '色相', min: -180, max: 180 },
                      { key: 'warmth', label: '暖かさ', min: -50, max: 50 }
                    ].map(filter => (
                      <div key={filter.key}>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-sm font-medium text-neutral-700">
                            {filter.label}
                          </label>
                          <span className="text-sm text-neutral-500">
                            {filters[filter.key as keyof typeof filters]}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={filter.min}
                          max={filter.max}
                          value={filters[filter.key as keyof typeof filters]}
                          onChange={(e) => setFilters({
                            ...filters,
                            [filter.key]: parseInt(e.target.value)
                          })}
                          className="w-full"
                        />
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'frames' && (
                  <motion.div
                    key="frames"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-neutral-800 mb-3">フレーム</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: 'none', name: 'なし' },
                          { id: 'polaroid', name: 'ポラロイド' },
                          { id: 'vintage', name: 'ビンテージ' },
                          { id: 'modern', name: 'モダン' }
                        ].map(frame => (
                          <button
                            key={frame.id}
                            onClick={() => setSelectedFrame(frame.id)}
                            className={`p-4 rounded-lg border-2 transition-all ${
                              selectedFrame === frame.id
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-neutral-200 hover:border-neutral-300'
                            }`}
                          >
                            <span className="text-sm font-medium">{frame.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
