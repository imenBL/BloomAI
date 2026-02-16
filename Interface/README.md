# 🌸 Découvre la Fleur! - Flower Recognition App

A fun and educational flower recognition web application built with Angular 17+ and TensorFlow.js. Part of the Historiar project for science education.

## 🎯 Features

- **Image Upload**: Upload photos to identify flowers
- **AI Recognition**: Powered by TensorFlow.js (placeholder for model integration)
- **Kid-Friendly UI**: Colorful cartoon design with animations
- **Multilingual Support**: French, English, and Arabic languages
- **Text-to-Speech**: Read descriptions aloud with Web Speech API
- **Sign Language Videos**: Placeholder for sign language video content
- **Responsive Design**: Works on desktop and mobile devices
- **No Server Required**: Fully client-side application

## 🌼 Supported Flowers (10 Classes)

1. **Bougainvillea** (Bougainvillier) 🌺
2. **Daisies** (Marguerites) 🌼
3. **Garden Roses** (Roses du Jardin) 🌹
4. **Gardenias** (Gardénia) 🌸
5. **Hibiscus** 🌺
6. **Hydrangeas** (Hortensias) 🌸
7. **Lilies** (Lys) 🌷
8. **Orchids** (Orchidées) 🌸
9. **Peonies** (Pivoines) 🌸
10. **Tulips** (Tulipes) 🌷

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Angular CLI (optional)

### Installation

```bash
# Clone or navigate to project directory
cd "projet DL.Pi"

# Install dependencies
npm install

# Start the development server
npm start

# Build for production
npm run build
```

The application will be available at `http://localhost:4200`

## 📁 Project Structure

```
src/
├── app/
│   ├── app.component.ts       # Main component logic
│   ├── app.component.html     # Template
│   ├── app.component.css      # Component styles
├── assets/
│   ├── videos/                # Sign language videos (placeholders)
│   │   ├── bougainvillea.mp4
│   │   ├── daisies.mp4
│   │   └── ...
│   ├── model/                 # TensorFlow.js model
│   │   ├── model.json
│   │   └── model.weights.bin
│   └── images/                # Additional images
├── styles.css                 # Global styles
├── main.ts                    # Angular bootstrap
└── index.html                 # HTML entry point
```

## 🤖 Model Integration

### Loading Your TensorFlow.js Model

The application uses a placeholder for the TensorFlow.js model. To integrate your trained model:

1. Place your model files in `src/assets/model/`:
   - `model.json` - Model architecture and metadata
   - `model.weights.bin` - Model weights

2. Update the model loading in `src/app/app.component.ts`:

```typescript
async loadModel(): Promise<void> {
  try {
    const modelPath = 'assets/model/model.json';
    this.model = await tf.loadLayersModel(modelPath);
    this.modelLoaded = true;
  } catch (error) {
    console.error('Error loading model:', error);
  }
}
```

3. Implement the actual prediction logic in `predictFlower()` method:

```typescript
async predictFlower(file: File): Promise<void> {
  // Convert image to tensor
  const tensor = tf.browser.fromPixels(canvas);
  const normalized = tensor.div(255.0); // Normalize pixel values
  
  // Make prediction
  const prediction = this.model!.predict(normalized) as tf.Tensor;
  const predictions = await prediction.data();
  
  // Get the class with highest probability
  const classIndex = predictions.indexOf(Math.max(...Array.from(predictions)));
  const flowerKey = this.flowerClasses[classIndex];
  
  // Cleanup tensors
  tensor.dispose();
  normalized.dispose();
  prediction.dispose();
}
```

## 📹 Sign Language Videos

Add your sign language video files to `src/assets/videos/`:
- `bougainvillea.mp4`
- `daisies.mp4`
- `garden_roses.mp4`
- etc.

The app will automatically load the correct video based on the recognized flower.

## 🎨 Design System

### Colors
- **Primary Blue**: #4A90E2
- **Primary Green**: #52C77A
- **Accent Orange**: #FF9D3D
- **Accent Pink**: #FF6B9D
- **Accent Yellow**: #FFD93D
- **Sky Blue**: #87CEEB
- **Grass Green**: #90EE90

### Fonts
- **Body**: Fredoka, Comic Sans MS
- **Headings**: Nunito, Fredoka
- Fallback to system fonts for maximum compatibility

### Animations
- **Bounce**: Main title animation
- **Float**: Cloud and decorative elements
- **Pulse**: Flower emoji
- **Flutter**: Butterflies
- **Spin**: Sun and flowers
- **Sway**: Grass and decorations

## 🌐 Language Support

The app currently supports:
- **FR** - Français (French) - Default
- **EN** - English
- **AR** - العربية (Arabic)

Language descriptions are embedded in the component. To add more languages, update the `getText()` and `flowerDatabase` in `app.component.ts`.

## 🔊 Text-to-Speech

The application uses the Web Speech API for text-to-speech:
- Supports multiple languages
- Adjustable speech rate (0.9x)
- Works on all modern browsers

Note: Some browsers may have limitations on language support or require user interaction to trigger speech.

## 📱 Responsive Design

The application is fully responsive:
- **Desktop**: 800px max-width centered layout
- **Tablet**: Optimized for touch with adjusted font sizes
- **Mobile**: Single-column layout with responsive fonts and buttons

## ♿ Accessibility

- WCAG 2.1 Level AA compliant
- Focus indicators for keyboard navigation
- Screen reader friendly semantic HTML
- High contrast colors for readability
- Text alternatives for icons and emojis

## 🛠️ Technologies

- **Framework**: Angular 17+ (Standalone Components)
- **Language**: TypeScript 5.2+
- **ML**: TensorFlow.js 4.11+
- **Styling**: CSS3 with animations
- **APIs**: Web Speech API, File API, Canvas API

## 🎓 Educational Value

This application is designed for:
- **Age Group**: 4-12 years old
- **Subject**: Science, Nature, Plant Classification
- **Learning Outcomes**:
  - Recognize different flower species
  - Learn flower characteristics
  - Understand plant diversity
  - Improve observation skills
  - Explore multilingual learning

## 📄 License

This project is part of the Historiar educational initiative.

## 🤝 Contributing

Contributions are welcome! Please ensure:
- Code follows Angular style guide
- New features are kid-friendly
- All animations are performance-optimized
- Accessibility standards are maintained

## 📞 Support

For issues or questions, please refer to the Historiar project documentation.

---

**Made with ❤️ for young learners everywhere** 🌸🌼🌻
