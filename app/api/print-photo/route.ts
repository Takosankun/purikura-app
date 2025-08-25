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

    // Create printing hotfolder if it doesn't exist
    const printingDir = join(process.cwd(), 'printing', 'hotfolder')
    if (!existsSync(printingDir)) {
      await mkdir(printingDir, { recursive: true })
    }

    // Generate filename with timestamp
    const timestamp = Date.now()
    const filename = `PRINT_${timestamp}.jpg`
    const filepath = join(printingDir, filename)

    // Remove data URL prefix and convert to buffer
    const base64Data = imageData.replace(/^data:image\/jpeg;base64,/, '')
    const buffer = Buffer.from(base64Data, 'base64')

    // Save the file to printing hotfolder
    await writeFile(filepath, buffer)

    return NextResponse.json({
      success: true,
      filename,
      filepath,
      timestamp,
      message: 'Photo sent to printing queue'
    })

  } catch (error) {
    console.error('Error printing photo:', error)
    return NextResponse.json(
      { error: 'Failed to send photo to printer' },
      { status: 500 }
    )
  }
}


