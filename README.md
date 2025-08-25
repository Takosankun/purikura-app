# PhotoBooth Pro - Next.js Application

A modern, full-stack photobooth application built with Next.js, featuring a beautiful UI inspired by professional photobooth systems. This application provides a complete solution for capturing, saving, printing, and sharing photos.

## ✨ Features

- **📸 Real-time Camera Capture**: High-quality webcam integration with multiple device support
- **🎯 Countdown Timer**: Professional countdown with visual feedback
- **💾 Photo Management**: Save photos locally with organized file structure
- **🖨️ Print Integration**: Hotfolder printing system for automatic printing
- **📱 QR Code Sharing**: Generate QR codes for easy photo sharing
- **🎨 Modern UI**: Beautiful, responsive design with smooth animations
- **⚙️ Settings Panel**: Comprehensive configuration options
- **🖥️ Fullscreen Mode**: Kiosk-ready fullscreen experience
- **🎵 Sound Effects**: Optional audio feedback for better UX

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Webcam access
- Modern browser with camera permissions

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

4. **Grant camera permissions** when prompted

## 📁 Project Structure

```
photobooth-app/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── save-photo/    # Save photos endpoint
│   │   ├── print-photo/   # Print photos endpoint
│   │   ├── share-photo/   # Share photos endpoint
│   │   └── photos/        # Serve photos endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── CameraComponent.tsx
│   ├── CountdownOverlay.tsx
│   ├── PhotoPreview.tsx
│   ├── ControlPanel.tsx
│   └── SettingsModal.tsx
├── hooks/                 # Custom hooks
│   └── useFullscreen.ts
├── captures/              # Saved photos (auto-created)
├── printing/              # Print hotfolder (auto-created)
│   └── hotfolder/
└── public/                # Static assets
```

## 🎮 How to Use

### Basic Photo Capture

1. **Access the app** in your browser
2. **Grant camera permissions** when prompted
3. **Click the capture button** to start the countdown
4. **Wait for the countdown** (3 seconds by default)
5. **Photo is captured** automatically

### Photo Actions

After capturing a photo, you can:

- **🔄 Retake**: Capture a new photo
- **💾 Save**: Save the photo to local storage
- **🖨️ Print**: Send to printing hotfolder
- **📱 Share**: Generate QR code for sharing

### Settings Configuration

Access settings via the gear icon to configure:

- **Camera Settings**: Countdown duration, photo quality
- **Display Settings**: Fullscreen mode, themes
- **Appearance**: Custom colors and branding
- **Output Settings**: Auto-save, auto-print, save directory

## 🖨️ Printing Setup

### Hotfolder Printing

1. **Configure your printer software** (e.g., DNP Hot Folder Print)
2. **Set the watch folder** to `printing/hotfolder/`
3. **Photos are automatically sent** to the hotfolder when "Print" is clicked
4. **Printer software processes** the files automatically

### Supported Print Software

- DNP Hot Folder Print
- Canon Print Studio Pro
- Epson Print Layout
- Any software that monitors folders

## 📱 Sharing Features

### QR Code Sharing

1. **Click "Share"** after capturing a photo
2. **QR code is generated** and saved
3. **Scan with phone camera** to access the photo
4. **Download or view** the photo on mobile devices

### Network Requirements

- Both devices must be on the same WiFi network
- Local network access required for sharing

## 🎨 Customization

### Branding

Customize the app with your own branding:

1. **Open Settings** → Appearance tab
2. **Choose primary and accent colors**
3. **Update the app title** in `app/layout.tsx`
4. **Add your logo** to the header

### Themes

Available themes:
- **Default**: Clean, professional design
- **Dark**: Dark mode for low-light environments
- **Light**: Bright, minimal design
- **Colorful**: Vibrant, playful design

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for custom configuration:

```env
# Server configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Camera settings
NEXT_PUBLIC_DEFAULT_COUNTDOWN=3
NEXT_PUBLIC_DEFAULT_QUALITY=0.9

# Print settings
PRINT_HOTFOLDER_PATH=./printing/hotfolder
```

### Camera Settings

- **Resolution**: Default 1920x1080 (configurable)
- **Quality**: 50-100% JPEG quality
- **Countdown**: 1-5 seconds
- **Auto-save**: Enable/disable automatic saving

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Adding Features

1. **New Components**: Add to `components/` directory
2. **API Routes**: Create in `app/api/` directory
3. **Styling**: Use Tailwind CSS classes
4. **Animations**: Use Framer Motion

## 🐛 Troubleshooting

### Common Issues

**Camera not working:**
- Check browser permissions
- Close other camera applications
- Try different camera device

**Photos not saving:**
- Check file permissions
- Ensure `captures/` directory exists
- Verify disk space

**Printing not working:**
- Check hotfolder path
- Verify printer software configuration
- Ensure file permissions

**Sharing not working:**
- Check network connectivity
- Verify both devices on same WiFi
- Check firewall settings

### Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support

## 📄 License

This project is for educational and business use. Please ensure you have proper licensing for any commercial deployment.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions:
- Check the troubleshooting section
- Review the documentation
- Open an issue on GitHub

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**


# purikura-app
