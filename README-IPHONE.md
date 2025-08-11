# iPhone Friend Status Widget - Development Guide

## 🚀 **iPhone App Development Setup**

This project is now configured as a **Progressive Web App (PWA)** that works like a native iPhone app with access to the camera and photo library.

### 📱 **Testing on iPhone**

#### **Method 1: Local Network Testing**
1. **Start Development Server:**
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:3001`

2. **Get Your Computer's IP Address:**
   - On Mac: `System Preferences > Network` or run `ifconfig | grep inet`
   - Find your local IP (usually `192.168.x.x`)

3. **Access on iPhone:**
   - Connect iPhone to same WiFi network
   - Open Safari and go to `http://YOUR_IP:3001`
   - Example: `http://192.168.1.100:3001`

#### **Method 2: Install as iPhone App**
1. **Open in Safari** on iPhone
2. **Tap the Share button** (box with arrow)
3. **Scroll down** and tap **"Add to Home Screen"**
4. **Tap "Add"** in the top right
5. **App will appear** on your home screen like a native app!

### 🎨 **iPhone-Specific Features**

#### **Native Photo Picker:**
- **📷 Take Photo** - Opens iPhone camera
- **📱 Choose from Library** - Opens iPhone photo gallery
- **🔗 URL Input** - Paste image links
- **Full-screen modal** with native iOS feel

#### **iPhone Optimizations:**
- ✅ **Safe Area Support** - Works with notch and home indicator
- ✅ **Touch Gestures** - Native tap and swipe behavior
- ✅ **No Address Bar** - Full screen app experience
- ✅ **iOS Status Bar** - Matches iPhone interface
- ✅ **Portrait Lock** - Optimized for iPhone orientation

### 🛠 **Development Commands**

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install PWA plugin (if needed)
npm install vite-plugin-pwa@latest --legacy-peer-deps
```

### 📦 **Production Deployment**

For production deployment on iPhone:

1. **Deploy to HTTPS hosting** (required for camera access):
   - Vercel, Netlify, or any HTTPS host
   - Camera/photo features require HTTPS in production

2. **Users can install** directly from Safari:
   - Visit your website on iPhone
   - Add to Home Screen
   - Works like native app!

### 🔧 **Key Files for iPhone Development**

- `vite.config.ts` - PWA configuration
- `public/manifest.json` - iPhone app manifest
- `index.html` - iPhone meta tags
- `src/components/PhotoPicker.tsx` - Native photo picker
- `src/components/PhotoPicker.css` - iPhone-optimized styles

### 📸 **Photo Picker Features**

The new `PhotoPicker` component provides:
- **Native file input** that opens iPhone camera/gallery
- **Image validation** (type and size checking)
- **Error handling** for failed uploads
- **Touch-optimized UI** for iPhone interaction
- **Safe area support** for all iPhone models

### 🎯 **Next Steps for iPhone Development**

1. **Test on real iPhone** using local network
2. **Deploy to HTTPS hosting** for production testing
3. **Add push notifications** (optional)
4. **Implement offline support** (PWA cache)
5. **Add iPhone shortcuts** and widgets

---

**Ready to test on iPhone! 📱✨**
