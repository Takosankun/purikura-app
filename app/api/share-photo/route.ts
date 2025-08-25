import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'
import QRCode from 'qrcode'

export async function POST(request: NextRequest) {
  try {
    const { imageData } = await request.json()

    if (!imageData) {
      return NextResponse.json(
        { error: 'No image data provided' },
        { status: 400 }
      )
    }

    // Create captures directory if it doesn't exist
    const capturesDir = join(process.cwd(), 'captures')
    if (!existsSync(capturesDir)) {
      await mkdir(capturesDir, { recursive: true })
    }

    // Generate filename with timestamp
    const timestamp = Date.now()
    const filename = `PB_${timestamp}.jpg`
    const filepath = join(capturesDir, filename)

    // Remove data URL prefix and convert to buffer
    const base64Data = imageData.replace(/^data:image\/jpeg;base64,/, '')
    const buffer = Buffer.from(base64Data, 'base64')

    // Save the photo
    await writeFile(filepath, buffer)

    // Generate share URL (you can customize this based on your setup)
    const host = request.headers.get('host') || 'localhost:3000'
    const protocol = request.headers.get('x-forwarded-proto') || 'http'
    const shareUrl = `${protocol}://${host}/api/photos/${filename}`

    // Generate QR code
    const qrCodeDataUrl = await QRCode.toDataURL(shareUrl, {
      width: 300,
      margin: 2,
      color: {
        dark: '#6366f1',
        light: '#ffffff'
      }
    })

    // Save QR code
    const qrFilename = `QR_${timestamp}.png`
    const qrFilepath = join(capturesDir, qrFilename)
    const qrBuffer = Buffer.from(qrCodeDataUrl.replace(/^data:image\/png;base64,/, ''), 'base64')
    await writeFile(qrFilepath, qrBuffer)

    return NextResponse.json({
      success: true,
      filename,
      shareUrl,
      qrCode: qrCodeDataUrl,
      qrFilename,
      timestamp
    })

  } catch (error) {
    console.error('Error sharing photo:', error)
    return NextResponse.json(
      { error: 'Failed to share photo' },
      { status: 500 }
    )
  }
}


