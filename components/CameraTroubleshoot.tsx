'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Camera, RefreshCw, Settings, AlertTriangle, CheckCircle } from 'lucide-react'

export default function CameraTroubleshoot() {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([])
  const [selectedDevice, setSelectedDevice] = useState<string>('')
  const [isTesting, setIsTesting] = useState(false)
  const [testResult, setTestResult] = useState<'success' | 'error' | null>(null)

  useEffect(() => {
    loadDevices()
  }, [])

  const loadDevices = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices()
      const cameras = devices.filter(device => device.kind === 'videoinput')
      setDevices(cameras)
      if (cameras.length > 0) {
        setSelectedDevice(cameras[0].deviceId)
      }
    } catch (error) {
      console.error('Error loading devices:', error)
    }
  }

  const testCamera = async () => {
    setIsTesting(true)
    setTestResult(null)
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId: selectedDevice ? { exact: selectedDevice } : undefined,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      })
      
      // Stop the test stream
      stream.getTracks().forEach(track => track.stop())
      setTestResult('success')
    } catch (error) {
      console.error('Camera test failed:', error)
      setTestResult('error')
    } finally {
      setIsTesting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-xl max-w-md mx-auto"
    >
      <div className="flex items-center space-x-3 mb-6">
        <Camera className="w-6 h-6 text-primary-600" />
        <h3 className="text-xl font-semibold text-neutral-900">Camera Setup</h3>
      </div>

      <div className="space-y-4">
        {/* Device Selection */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            Select Camera Device
          </label>
          <select
            value={selectedDevice}
            onChange={(e) => setSelectedDevice(e.target.value)}
            className="w-full px-4 py-2 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {devices.map((device) => (
              <option key={device.deviceId} value={device.deviceId}>
                {device.label || `Camera ${device.deviceId.slice(0, 8)}`}
              </option>
            ))}
          </select>
        </div>

        {/* Test Button */}
        <button
          onClick={testCamera}
          disabled={isTesting}
          className="w-full btn-primary flex items-center justify-center space-x-2"
        >
          {isTesting ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <Camera className="w-5 h-5" />
          )}
          <span>{isTesting ? 'Testing...' : 'Test Camera'}</span>
        </button>

        {/* Test Result */}
        {testResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-4 rounded-xl flex items-center space-x-3 ${
              testResult === 'success' 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}
          >
            {testResult === 'success' ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-600" />
            )}
            <span className={`text-sm font-medium ${
              testResult === 'success' ? 'text-green-800' : 'text-red-800'
            }`}>
              {testResult === 'success' 
                ? 'Camera working! Ready to use.' 
                : 'Camera test failed. Check permissions and try again.'
              }
            </span>
          </motion.div>
        )}

        {/* Troubleshooting Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-blue-800 mb-2">Troubleshooting Tips:</h4>
          <ul className="text-xs text-blue-700 space-y-1">
            <li>• Make sure no other apps are using the camera</li>
            <li>• Check browser camera permissions</li>
            <li>• Try refreshing the page</li>
            <li>• Close Zoom, Teams, or other video apps</li>
          </ul>
        </div>

        {/* Refresh Button */}
        <button
          onClick={loadDevices}
          className="w-full btn-secondary flex items-center justify-center space-x-2"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Refresh Devices</span>
        </button>
      </div>
    </motion.div>
  )
}


