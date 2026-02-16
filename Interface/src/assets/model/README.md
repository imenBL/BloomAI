# Model Directory

Place your TensorFlow.js trained model files here.

## Required Files

### model.json
Contains the model architecture, topology, and metadata.

**Format:**
```json
{
  "format": "layers-model",
  "modelTopology": { ... },
  "weightsManifest": [ ... ]
}
```

### model.weights.bin
Binary file containing the model weights.

## Model Requirements

- **Input Shape**: 224x224x3 (RGB images)
- **Output**: 10 classes (flower classification)
- **Classes** (in order):
  1. bougainvillea
  2. daisies
  3. garden_roses
  4. gardenias
  5. hibiscus
  6. hydrangeas
  7. lilies
  8. orchids
  9. peonies
  10. tulip

## Training Notes

- Use image normalization (divide by 255 or standardize)
- Augment training data (rotations, flips, zoom)
- Use validation data for monitoring
- Save as TensorFlow.js layers model format

## Example: Converting from TensorFlow/Keras

```python
import tensorflowjs as tfjs
from tensorflow.keras import models

# Load your trained model
model = models.load_model('flower_model.h5')

# Convert to TensorFlow.js format
tfjs.converters.save_keras_model(model, 'model_directory')
```

## Testing the Model

Once your model is in place, uncomment the model loading code in `app.component.ts`:

```typescript
const modelPath = 'assets/model/model.json';
this.model = await tf.loadLayersModel(modelPath);
```

Then update the `predictFlower()` method to use actual predictions instead of mock predictions.
