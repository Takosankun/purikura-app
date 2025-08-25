import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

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

    // Save the file
    await writeFile(filepath, buffer)

    return NextResponse.json({
      success: true,
      filename,
      filepath,
      timestamp
    })

  } catch (error) {
    console.error('Error saving photo:', error)
    return NextResponse.json(
      { error: 'Failed to save photo' },
      { status: 500 }
    )
  }
}


