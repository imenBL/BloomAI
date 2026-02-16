# 📋 Installation & Setup Guide

## ✅ Prerequisites

Before starting, ensure you have:

1. **Node.js** (v18 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version` should show v18+

2. **npm** (comes with Node.js)
   - Verify: `npm --version` should show 9+

3. **Git** (optional, for version control)
   - Download: https://git-scm.com/

4. **A modern web browser**
   - Chrome/Edge, Firefox, Safari, or Opera

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies

**On Windows:**
```bash
cd "projet DL.Pi"
npm install
```

**On macOS/Linux:**
```bash
cd "projet DL.Pi"
npm install
```

This will download all required packages (~500MB) and may take 2-5 minutes.

### Step 2: Start Development Server

```bash
npm start
```

The application will start on `http://localhost:4200`

### Step 3: Open in Browser

Navigate to: **http://localhost:4200**

You should see the colorful home screen with "Découvre la fleur!" title.

---

## 📁 Project Structure After Installation

```
projet DL.Pi/
├── node_modules/              ← Installed packages (don't edit)
├── src/                       ← Source code
│   ├── app/
│   │   ├── app.component.ts   ← Main component
│   │   ├── app.component.html ← Template
│   │   └── app.component.css  ← Styles
│   ├── assets/
│   │   ├── model/             ← TensorFlow.js model
│   │   ├── videos/            ← Sign language videos
│   │   └── images/            ← Additional images
│   ├── styles.css
│   ├── main.ts
│   └── index.html
├── dist/                      ← Production build (after npm run build)
├── package.json               ← Dependencies list
├── angular.json               ← Angular config
├── tsconfig.json              ← TypeScript config
├── README.md                  ← Project overview
└── DEVELOPMENT.md             ← Development guide
```

---

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server (http://localhost:4200) |
| `npm run build` | Build for production |
| `npm run watch` | Watch mode for development |

---

## 🔧 Troubleshooting

### Issue: "npm: command not found"
**Solution:**
- Node.js is not installed or not in PATH
- Reinstall Node.js from https://nodejs.org/
- Restart your terminal after installation

### Issue: "Port 4200 already in use"
**Solution:**
```bash
# Use a different port
ng serve --port 4201
```

### Issue: Module not found errors
**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: TensorFlow.js model not loading
**Solution:**
1. Check that `src/assets/model/model.json` exists
2. Verify model file path in `app.component.ts`
3. Check browser console for CORS errors
4. For now, the mock prediction function allows testing without a real model

### Issue: Text-to-speech not working
**Solution:**
- Some browsers require HTTPS for Web Speech API
- Check browser permissions
- Verify language is supported: `fr-FR`, `en-US`, `ar-SA`

### Issue: Videos not playing
**Solution:**
1. Add MP4 files to `src/assets/videos/`
2. Name them exactly: `[flowerclass].mp4`
3. Format: MP4 with H.264 codec
4. For testing, placeholder videos can be used

---

## 📱 Testing the App

### Home Screen
- ✓ Title appears in yellow
- ✓ Language buttons in top right
- ✓ "Charger une photo" button is orange and large
- ✓ Animations (sun, cloud, butterfly) are visible

### Upload & Result
- ✓ Click upload button
- ✓ Select an image from your computer
- ✓ Image displays on result screen
- ✓ Flower name appears with emoji
- ✓ Description shows below
- ✓ Read text button works (speaker icon)
- ✓ Language toggle works on result screen

### Text-to-Speech
- ✓ Click "Lire le texte" (🔊) button
- ✓ Description should be spoken aloud
- ✓ Speed is reasonable (not too fast/slow)

### Navigation
- ✓ "Nouvelle recherche" button returns to home
- ✓ Language changes update all text
- ✓ "Quitter" button shows thank you screen

---

## 🎓 Next Steps

### 1. Add Your Trained Model
```
1. Convert your TensorFlow model to TensorFlow.js format
2. Place model.json and model.weights.bin in src/assets/model/
3. Uncomment model loading in app.component.ts
4. Update predictFlower() to use real predictions
```

### 2. Add Sign Language Videos
```
1. Create or obtain 10 sign language videos
2. Format as MP4 files
3. Name them: bougainvillea.mp4, daisies.mp4, etc.
4. Place in src/assets/videos/
```

### 3. Customize Design
```
- Edit colors in app.component.css (CSS variables)
- Modify animations in @keyframes
- Change fonts via Google Fonts in index.html
```

### 4. Add More Flowers
```
- Add to flowerClasses array
- Add to flowerDatabase with descriptions
- Add video file
- Retrain model with new class
```

### 5. Deploy
```bash
# Build for production
npm run build

# Deploy dist/flower-recognition/ to your hosting
# (Firebase, Vercel, Netlify, etc.)
```

---

## 📖 Helpful Resources

- **Angular 17+ Docs**: https://angular.io
- **TensorFlow.js Guide**: https://www.tensorflow.org/js
- **Web Speech API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API
- **HTML5 File API**: https://developer.mozilla.org/en-US/docs/Web/API/File

---

## ✨ Features Checklist

### Completed Features
- ✅ Angular 17+ standalone components
- ✅ Kid-friendly cartoon UI (sky blue, grass green)
- ✅ Colorful design (blue, green, pink, orange, yellow)
- ✅ Large rounded buttons
- ✅ Fun animations (bounce, float, pulse, etc.)
- ✅ Image upload functionality
- ✅ 10 flower classes with descriptions
- ✅ Multilingual support (FR/EN/AR)
- ✅ Text-to-speech integration
- ✅ Sign language video placeholders
- ✅ Responsive design (desktop & mobile)
- ✅ Accessibility features
- ✅ TensorFlow.js integration ready

### Ready for You to Add
- ⏳ Trained TensorFlow.js model
- ⏳ Sign language video files
- ⏳ Custom CSS/design adjustments
- ⏳ Additional flower classes
- ⏳ Backend API integration (optional)

---

## 🆘 Getting Help

If you encounter issues:

1. **Check the console**: Press F12 → Console tab for error messages
2. **Read DEVELOPMENT.md**: Detailed technical guide
3. **Review error logs**: `npm install` output may show missing dependencies
4. **Clear cache**: Delete `node_modules` and reinstall

---

## 🎉 You're All Set!

Your flower recognition app is ready to use. Start with:

```bash
npm start
```

Then open http://localhost:4200 in your browser.

**Happy learning! 🌸🌼🌻**
