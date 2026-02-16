# 🚀 Development Guide - Flower Recognition App

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Navigate to http://localhost:4200
```

## Project Architecture

### Component Structure

The app uses a **single standalone component** (`AppComponent`) following Angular 17+ best practices:

```
AppComponent (Standalone)
├── State Management (currentScreen, currentLanguage, etc.)
├── Model Management (TensorFlow.js integration)
├── Language System (multilingual support)
├── Flower Database (metadata and descriptions)
└── UI Logic (upload, prediction, navigation)
```

### Screen States

1. **Home Screen** (`currentScreen = 'home'`)
   - Upload interface
   - Language toggle
   - Decorative animations

2. **Result Screen** (`currentScreen = 'result'`)
   - Display uploaded image
   - Show flower recognition result
   - Sign language video
   - Text-to-speech controls

3. **Thank You Screen** (`currentScreen = 'thank-you'`)
   - Exit screen with animations
   - Return to home button

## Key Features Implementation

### 1. Image Upload & Processing

```typescript
onImageUpload(event: any): void {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = (e: any) => {
    this.uploadedImage = e.target.result;  // Base64 image
    this.predictFlower(file);               // Process for ML
  };
}
```

### 2. TensorFlow.js Integration

**Model Loading:**
```typescript
async loadModel(): Promise<void> {
  const modelPath = 'assets/model/model.json';
  this.model = await tf.loadLayersModel(modelPath);
  this.modelLoaded = true;
}
```

**Image Prediction:**
```typescript
async predictFlower(file: File): Promise<void> {
  // 1. Load image
  // 2. Resize to 224x224
  // 3. Normalize pixel values
  // 4. Create tensor
  // 5. Predict with model
  // 6. Get class with max probability
  // 7. Fetch flower data from database
}
```

### 3. Multilingual Support

**Language Toggle:**
```typescript
toggleLanguage(lang: 'fr' | 'en' | 'ar'): void {
  this.currentLanguage = lang;
}
```

**Translation Function:**
```typescript
getText(key: string): string {
  const translations = {
    title: { fr: '...', en: '...', ar: '...' },
    // ...
  };
  return translations[key]?.[this.currentLanguage] || key;
}
```

### 4. Text-to-Speech

```typescript
speakDescription(): void {
  const text = this.predictedFlower.descriptions[this.currentLanguage];
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = this.currentLanguage === 'fr' ? 'fr-FR' : 
                   this.currentLanguage === 'en' ? 'en-US' : 'ar-SA';
  utterance.rate = 0.9;
  speechSynthesis.speak(utterance);
}
```

## File Structure

```
src/
├── app/
│   ├── app.component.ts          # Component logic (500+ lines)
│   ├── app.component.html        # Template (3 screens)
│   └── app.component.css         # Styles with animations
├── assets/
│   ├── model/
│   │   ├── model.json            # Model architecture
│   │   └── model.weights.bin     # Model weights
│   ├── videos/
│   │   ├── bougainvillea.mp4
│   │   ├── daisies.mp4
│   │   └── ... (10 videos)
│   └── images/
├── environments/
│   ├── environment.ts            # Dev config
│   └── environment.prod.ts       # Prod config
├── styles.css                    # Global styles
├── main.ts                       # Angular bootstrap
└── index.html                    # HTML entry point
```

## Styling System

### Design Tokens

```css
--primary-blue: #4A90E2;
--primary-green: #52C77A;
--accent-orange: #FF9D3D;
--accent-pink: #FF6B9D;
--accent-yellow: #FFD93D;
--sky-blue: #87CEEB;
--grass-green: #90EE90;
--text-dark: #333333;
```

### Key Animations

| Animation | Duration | Effect |
|-----------|----------|--------|
| bounce | 2s | Up-down movement |
| float | 6s | Horizontal drift |
| buzz | 3s | Bee movement |
| flutter | 2s | Butterfly wings |
| sway | 4s | Gentle rotation |
| spin | 20s | 360° rotation |
| pulse | 2s | Scale up-down |
| wave | 1s | Y-axis movement |

## Flower Database Schema

```typescript
interface FlowerData {
  name: string;           // Display name
  emoji: string;          // Flower emoji
  descriptions: {
    fr: string;          // French description
    en: string;          // English description
    ar: string;          // Arabic description
  };
  image?: string;        // Optional image path
}
```

## Responsiveness

- **Desktop**: Full layout, 800px max-width
- **Tablet**: Adjusted font sizes, touch-optimized buttons
- **Mobile**: Single column, larger touch targets

Media query breakpoints:
- `768px` - Tablet adjustments
- `480px` - Mobile adjustments

## Performance Considerations

1. **Image Processing**
   - Resize before prediction (224x224)
   - Convert to tensor efficiently
   - Dispose tensors after use

2. **Model Loading**
   - Load model on component init
   - Cache model in memory
   - Handle loading errors gracefully

3. **Animations**
   - Use CSS animations (GPU accelerated)
   - Avoid JavaScript animations
   - Debounce rapid interactions

## Testing

### Manual Testing Checklist

- [ ] Upload image and verify display
- [ ] Check prediction accuracy
- [ ] Test all language toggles
- [ ] Verify text-to-speech in each language
- [ ] Test video player functionality
- [ ] Check responsive design on mobile
- [ ] Test keyboard navigation
- [ ] Verify accessibility features

### Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support (Web Speech may vary)
- Safari: Full support (iOS may limit Web Speech)
- Mobile browsers: Responsive, touch-optimized

## Deployment

### Build for Production

```bash
npm run build
```

Outputs to `dist/flower-recognition/`

### Deployment Options

1. **Static Hosting** (Firebase, Vercel, Netlify)
   ```bash
   npm run build
   # Upload dist/ folder
   ```

2. **Docker**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   
   FROM nginx:alpine
   COPY --from=builder /app/dist/flower-recognition /usr/share/nginx/html
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

## Customization Guide

### Add New Flower Class

1. Add to `flowerClasses` array:
```typescript
flowerClasses = [..., 'new_flower'];
```

2. Add to `flowerDatabase`:
```typescript
flowerDatabase: { ...,
  new_flower: {
    name: 'Display Name',
    emoji: '🌸',
    descriptions: {
      fr: '...',
      en: '...',
      ar: '...'
    }
  }
}
```

3. Add video: `src/assets/videos/new_flower.mp4`

4. Retrain model with new class

### Change Color Scheme

Update CSS variables in `:host`:
```css
:host {
  --primary-blue: #YOUR_COLOR;
  --accent-orange: #YOUR_COLOR;
  /* ... */
}
```

### Modify Animations

Edit animations in `app.component.css`:
```css
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-30px); } /* Adjust offset */
}
```

## Troubleshooting

### Model Won't Load
- Check file path: `src/assets/model/model.json`
- Verify CORS headers if hosted remotely
- Check browser console for errors

### Text-to-Speech Not Working
- Some browsers require HTTPS
- Check browser permissions
- Verify language code: `fr-FR`, `en-US`, `ar-SA`

### Images Not Displaying
- Check file upload handler
- Verify image format (jpg, png, webp)
- Check file size limits

### Performance Issues
- Optimize video file sizes
- Reduce animation count
- Implement lazy loading for assets

## Contributing

1. Follow Angular style guide
2. Keep kid-friendly design principles
3. Test accessibility
4. Document changes
5. Optimize performance

## Additional Resources

- [Angular 17 Documentation](https://angular.io)
- [TensorFlow.js Guide](https://www.tensorflow.org/js)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Historiar Project](link-to-historiar)

---

**Happy coding! 🌸**
