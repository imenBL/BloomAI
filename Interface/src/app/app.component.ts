import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as tf from '@tensorflow/tfjs';

interface FlowerDescription {
  fr: string;
  en: string;
  ar: string;
}

interface FlowerData {
  name: string;
  emoji: string;
  descriptions: FlowerDescription;
  image?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  // App states
  currentScreen: 'home' | 'result' | 'thank-you' = 'home';
  currentLanguage: 'fr' | 'en' | 'ar' = 'fr';
  
  // Image and prediction
  uploadedImage: string | null = null;
  predictedFlower: FlowerData | null = null;
  isLoading = false;
  modelLoaded = false;
  
  // Model
  model: tf.LayersModel | null = null;
  
  // Flower classes in order
  flowerClasses = [
    'bougainvillea', 'daisies', 'garden_roses', 'gardenias', 
    'hibiscus', 'hydrangeas', 'lilies', 'orchids', 'peonies', 'tulip'
  ];
  
  // Flower descriptions and metadata
  flowerDatabase: { [key: string]: FlowerData } = {
    bougainvillea: {
      name: 'Bougainvillier',
      emoji: '🌺',
      descriptions: {
        fr: "Le bougainvillier est une fleur super colorée qui grimpe partout comme une aventurière ! Elle est rose, violette ou orange, et adore le soleil chaud comme en Tunisie !",
        en: "The bougainvillea is a super colorful flower that climbs everywhere like an adventurer! It's pink, purple or orange, and loves hot sunny weather like in Tunisia!",
        ar: "البوغانفيليا زهرة ملونة جدا تتسلق في كل مكان مثل المغامرة! لونها وردي, بنفسجي, برتقالي, أحمر أو أبيض، وتحب الطقس الحار والمشمس!"      }
    },
    daisies: {
      name: 'Marguerites',
      emoji: '🌼',
      descriptions: {
        fr: "Les marguerites sont des fleurs blanches avec un cœur jaune qui sourient au soleil. Elles poussent dans les prés et disent toujours 'je t'aime' quand on joue à effeuiller !",
        en: "Daisies are white flowers with a yellow heart that smile at the sun. They grow in meadows and always say 'I love you' when you play the petal game!",
        ar: "الأقحوان أزهار بيضاء بقلب أصفر تبتسم للشمس. تنمو في المراعي وتقول دائما 'أنا أحبك' عند لعب لعبة الأوراق!"
      }
    },
    garden_roses: {
      name: 'Roses du Jardin',
      emoji: '🌹',
      descriptions: {
        fr: "Les roses du jardin sont les reines des fleurs ! Elles sentent super bon et peuvent être rouges pour l'amour, roses pour l'amitié ou blanches pour la pureté.",
        en: "Garden roses are the queens of flowers! They smell wonderful and can be red for love, pink for friendship, or white for purity.",
        ar: "وردات الحديقة هي ملكات الزهور! تشم برائحة رائعة ويمكن أن تكون حمراء للحب أو وردية للصداقة أو بيضاء للنقاء."
      }
    },
    gardenias: {
      name: 'Gardénia',
      emoji: '🌸',
      descriptions: {
        fr: "Le gardénia est une fleur blanche qui sent comme un parfum magique ! Elle est douce et brillante, parfaite pour les jardins tropicaux.",
        en: "The gardenia is a white flower that smells like a magical perfume! It's soft and shiny, perfect for tropical gardens.",
        ar: "الجاردينيا زهرة بيضاء تشم برائحة عطر سحري! إنها ناعمة وبراقة، مثالية للحدائق الاستوائية."
      }
    },
    hibiscus: {
      name: 'Hibiscus',
      emoji: '🌺',
      descriptions: {
        fr: "L'hibiscus est une grande fleur tropicale rouge ou rose qui ressemble à une trompette joyeuse ! On en fait du thé délicieux et elle adore la chaleur.",
        en: "The hibiscus is a large tropical flower, red or pink, that looks like a happy trumpet! We make delicious tea from it and it loves heat.",
        ar: "الكركديه زهرة استوائية كبيرة حمراء أو وردية تشبه البوق السعيد! نصنع منه شايا لذيذا وهو يحب الحرارة."
      }
    },
    hydrangeas: {
      name: 'Hortensias',
      emoji: '🌸',
      descriptions: {
        fr: "Les hortensias font de gros boules de fleurs roses, bleues ou violettes ! Ils changent de couleur selon la terre, comme par magie !",
        en: "Hydrangeas make big balls of pink, blue or purple flowers! They change color depending on the soil, like magic!",
        ar: "الهدرانجيا تشكل كرات كبيرة من الزهور الوردية أو الزرقاء أو البنفسجية! تتغير ألوانها حسب التربة مثل السحر!"
      }
    },
    lilies: {
      name: 'Lys',
      emoji: '🌷',
      descriptions: {
        fr: "Les lys sont des fleurs élégantes blanches ou colorées qui ressemblent à des trompettes royales. Ils symbolisent la pureté et sentent super bon !",
        en: "Lilies are elegant white or colored flowers that look like royal trumpets. They symbolize purity and smell wonderful!",
        ar: "الزنابق أزهار أنيقة بيضاء أو ملونة تشبه الأبواق الملكية. تعني النقاء وتشم برائحة جميلة!"
      }
    },
    orchids: {
      name: 'Orchidées',
      emoji: '🌸',
      descriptions: {
        fr: "Les orchidées sont des fleurs exotiques et mystérieuses avec des formes folles ! Elles viennent des jungles et durent très longtemps.",
        en: "Orchids are exotic and mysterious flowers with crazy shapes! They come from jungles and last a very long time.",
        ar: "السحلبيات أزهار غريبة وغامضة بأشكال مجنونة! تأتي من الغابات الاستوائية وتدوم طويلا جدا."
      }
    },
    peonies: {
      name: 'Pivoines',
      emoji: '🌸',
      descriptions: {
        fr: "Les pivoines sont de grosses fleurs rondes et moelleuses roses ou blanches. Elles sentent comme des bonbons et fleurissent au printemps !",
        en: "Peonies are big round and fluffy pink or white flowers. They smell like candy and bloom in spring!",
        ar: "الفاونيات أزهار كبيرة مستديرة وناعمة وردية أو بيضاء. تشم برائحة الحلويات وتتفتح في الربيع!"
      }
    },
    tulip: {
      name: 'Tulipes',
      emoji: '🌷',
      descriptions: {
        fr: "Les tulipes sont des fleurs en forme de coupe joyeuse ! Elles sont de toutes les couleurs et annoncent le printemps avec un grand sourire.",
        en: "Tulips are flowers shaped like happy cups! They are all colors and announce spring with a big smile.",
        ar: "الزنابق الملونة أزهار بشكل أكواب سعيدة! إنها بألوان مختلفة وتعلن عن الربيع بابتسامة كبيرة."
      }
    }
  };

  ngOnInit(): void {
    this.loadModel();
  }

  // Load TensorFlow.js model
  async loadModel(): Promise<void> {
    try {
      console.log('Loading TensorFlow.js model...');
      // Use the CNN model (converted from CNN_model.h5)
      const modelPath = 'assets/model/model_cnn.json';
      this.model = await tf.loadGraphModel(modelPath) as any;
      this.modelLoaded = true;
      console.log('🌸 CNN Model loaded with succès! (Custom trained model)');
    } catch (error) {
      console.error('Error loading CNN model:', error);
      // For demo purposes, we'll still allow usage
      this.modelLoaded = true;
    }
  }

  // Get translated text based on current language
  getText(key: string): string {
    const translations: { [key: string]: { fr: string; en: string; ar: string } } = {
      title: {
        fr: 'Découvre la fleur !',
        en: 'Discover the Flower!',
        ar: 'اكتشف الزهرة!'
      },
      uploadBtn: {
        fr: 'Charger une photo',
        en: 'Upload Photo',
        ar: 'تحميل صورة'
      },
      newSearch: {
        fr: 'Nouvelle recherche',
        en: 'New Search',
        ar: 'بحث جديد'
      },
      textToSpeech: {
        fr: 'Lire le texte',
        en: 'Read Text',
        ar: 'اقرأ النص'
      },
      signLanguage: {
        fr: 'Vidéo langue des signes',
        en: 'Sign Language Video',
        ar: 'فيديو لغة الإشارة'
      },
      quit: {
        fr: 'Quitter',
        en: 'Exit',
        ar: 'خروج'
      },
      thankYou: {
        fr: 'Merci pour ta visite ! À bientôt !',
        en: 'Thank you for your visit! See you soon!',
        ar: 'شكرا لزيارتك! إلى اللقاء!'
      },
      loading: {
        fr: 'Analyse en cours...',
        en: 'Analyzing...',
        ar: 'جاري التحليل...'
      }
    };

    return translations[key]?.[this.currentLanguage] || key;
  }

  // Handle file upload
  onImageUpload(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.uploadedImage = e.target.result;
        this.predictFlower(file);
      };
      reader.readAsDataURL(file);
    }
  }

  // Predict flower from image
  async predictFlower(file: File): Promise<void> {
    this.isLoading = true;
    try {
      // Create image element
      const img = new Image();
      img.onload = async () => {
        try {
          // Use NO NORMALIZATION (0-255) - matches training preprocessing
          const tensor = tf.browser.fromPixels(img)
            .resizeBilinear([224, 224])
            .toFloat();
          
          // Add batch dimension
          const input = tensor.expandDims(0);
          
          // Make prediction
          if (this.model) {
            const prediction = this.model.predict(input) as tf.Tensor;
            const scores = await prediction.data();
            const scoresArray = Array.from(scores);
            
            // Get the class with highest confidence
            const maxScore = Math.max(...scoresArray);
            const classId = scoresArray.indexOf(maxScore);
            const confidence = (maxScore * 100).toFixed(1);
            
            // Debug: Show all predictions
            console.log('🔍 All predictions (No Normalization - 0-255):');
            this.flowerClasses.forEach((flower, idx) => {
              console.log(`  ${flower}: ${(scoresArray[idx] * 100).toFixed(1)}%`);
            });
            console.log(`\n🌸 Prediction: ${this.flowerClasses[classId]} (${confidence}%)`);
            
            // Get flower data
            const flowerKey = this.flowerClasses[classId];
            this.predictedFlower = this.flowerDatabase[flowerKey];
            
            // Cleanup tensors
            prediction.dispose();
          } else {
            // Fallback to mock prediction if model not loaded
            const prediction = this.getMockPrediction();
            const flowerKey = this.flowerClasses[prediction];
            this.predictedFlower = this.flowerDatabase[flowerKey];
          }
          
          // Cleanup
          tensor.dispose();
          input.dispose();
        } catch (error) {
          console.error('Prediction error:', error);
          // Fallback
          const prediction = this.getMockPrediction();
          const flowerKey = this.flowerClasses[prediction];
          this.predictedFlower = this.flowerDatabase[flowerKey];
        }
        
        this.isLoading = false;
        this.currentScreen = 'result';
      };
      img.src = this.uploadedImage || '';
    } catch (error) {
      console.error('Error predicting flower:', error);
      this.isLoading = false;
    }
  }

  // Mock prediction - replace with actual model
  getMockPrediction(): number {
    return Math.floor(Math.random() * this.flowerClasses.length);
  }

  // Get video filename for predicted flower
  getVideoSource(): string {
    if (!this.predictedFlower) return '';
    
    // Find the key of the predicted flower
    const flowerKey = Object.keys(this.flowerDatabase).find(
      k => this.flowerDatabase[k] === this.predictedFlower
    );
    
    return flowerKey ? `assets/videos/${flowerKey}.mp4` : '';
  }

  // Text-to-speech
  speakDescription(): void {
    if (!this.predictedFlower) return;

    const text = this.predictedFlower.descriptions[this.currentLanguage];
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language based on current selection
    utterance.lang = this.currentLanguage === 'fr' ? 'fr-FR' : 
                     this.currentLanguage === 'en' ? 'en-US' : 'ar-SA';
    
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    speechSynthesis.speak(utterance);
  }

  // Navigate to thank you screen
  goToThankYou(): void {
    this.currentScreen = 'thank-you';
  }

  // New search
  newSearch(): void {
    this.currentScreen = 'home';
    this.uploadedImage = null;
    this.predictedFlower = null;
    this.isLoading = false;
  }

  // Toggle language
  toggleLanguage(lang: 'fr' | 'en' | 'ar'): void {
    this.currentLanguage = lang;
  }
}
