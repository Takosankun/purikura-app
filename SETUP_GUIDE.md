# 🚀 PhotoBooth Pro - Quick Setup Guide

## ✅ What's Ready

Your PhotoBooth Pro application is **fully functional** and ready to use! Here's what you have:

### 🎯 Core Features Working
- ✅ **Real-time camera capture** with webcam integration
- ✅ **Professional countdown timer** with visual feedback
- ✅ **Photo preview** with action buttons
- ✅ **Save photos** to local storage
- ✅ **Print integration** via hotfolder system
- ✅ **QR code sharing** for mobile access
- ✅ **Settings panel** for customization
- ✅ **Fullscreen mode** for kiosk use
- ✅ **Modern UI** with smooth animations

### 🎨 Design Features
- ✅ **Clean, professional interface** inspired by modern photobooth systems
- ✅ **Responsive design** that works on all screen sizes
- ✅ **Smooth animations** using Framer Motion
- ✅ **Custom color scheme** with your own branding
- ✅ **Beautiful typography** with Google Fonts

## 🚀 How to Start

### Option 1: Quick Start (Already Running!)
```bash
# The app is already running! Just open your browser:
open http://localhost:3000
```

### Option 2: Fresh Start
```bash
# Stop the current server (Ctrl+C), then:
npm run dev
```

## 📸 How to Use

1. **Open the app** in your browser
2. **Grant camera permissions** when prompted
3. **Click the big capture button** to start
4. **Wait for the 3-second countdown**
5. **Photo is captured automatically**
6. **Choose your action**: Retake, Save, Print, or Share

## 🎛️ Settings & Customization

Click the **gear icon** in the top-right to access:

- **Camera Settings**: Adjust countdown duration, photo quality
- **Display Settings**: Fullscreen mode, themes
- **Appearance**: Custom colors for your brand
- **Output Settings**: Auto-save, auto-print, save directory

## 🖨️ Printing Setup

1. **Install printer software** (DNP Hot Folder Print, Canon Print Studio Pro, etc.)
2. **Configure the hotfolder** to watch: `printing/hotfolder/`
3. **Click "Print"** after capturing photos
4. **Photos automatically print** via your printer software

## 📱 Sharing Features

1. **Click "Share"** after capturing a photo
2. **QR code is generated** and saved
3. **Scan with your phone** to access the photo
4. **Download or view** on mobile devices

## 🎨 Branding Your Photobooth

### Quick Branding Changes

1. **Update the title** in `app/layout.tsx`:
   ```tsx
   title: 'Your Brand Name - PhotoBooth'
   ```

2. **Change colors** in `tailwind.config.js`:
   ```js
   primary: {
     500: '#YOUR_COLOR_HERE'
   }
   ```

3. **Add your logo** to the header in `app/page.tsx`

## 📁 File Structure

```
photobooth-app/
├── captures/           # 📸 Your photos are saved here
├── printing/hotfolder/ # 🖨️ Print files go here
├── app/               # 🖥️ Main application code
├── components/        # 🧩 React components
├── hooks/            # 🔧 Custom hooks
└── public/           # 🌐 Static assets
```

## 🔧 Troubleshooting

### Camera Issues
- **Check browser permissions** for camera access
- **Close other camera apps** (Zoom, Teams, etc.)
- **Try different camera** in settings

### Photo Saving Issues
- **Check file permissions** for the captures folder
- **Ensure disk space** is available
- **Verify the app has write access**

### Printing Issues
- **Check hotfolder path** in printer software
- **Verify file permissions** for printing folder
- **Test with a simple photo** first

## 🎉 Next Steps

Your photobooth is ready for business! Consider:

1. **Add your logo and branding**
2. **Configure your printer software**
3. **Test with your camera setup**
4. **Customize colors and themes**
5. **Add sound effects** (optional)
6. **Set up auto-start** for kiosk mode

## 📞 Support

If you need help:
- Check the main `README.md` for detailed documentation
- Review the troubleshooting section above
- The app is built with modern web standards and should work reliably

---

**🎊 Congratulations! Your PhotoBooth Pro is ready to capture amazing moments!**


