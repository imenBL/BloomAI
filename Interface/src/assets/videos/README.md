# Sign Language Videos Directory

Place sign language video files here for each flower class.

## Required Video Files

Create or place MP4 video files with the following names:

<!-- - `bougainvillea.mp4` - Bougainvillea flower (sign language) -->
- `daisies.mp4` - Daisies flower (sign language)
<!-- - `garden_roses.mp4` - Garden roses (sign language) -->
<!-- - `gardenias.mp4` - Gardenias flower (sign language) -->
<!-- - `hibiscus.mp4` - Hibiscus flower (sign language) -->
- `hydrangeas.mp4` - Hydrangeas flower (sign language)
- `lilies.mp4` - Lilies flower (sign language)
<!-- - `orchids.mp4` - Orchids flower (sign language) -->
<!-- - `peonies.mp4` - Peonies flower (sign language) -->
<!-- - `tulip.mp4` - Tulip flower (sign language) -->

## Video Specifications

- **Format**: MP4 (H.264 video codec)
- **Resolution**: 1280x720 (720p) or higher
- **Frame Rate**: 30 fps
- **Duration**: 30-60 seconds recommended
- **Audio**: Optional (can be silent)
- **Subtitles**: Optional (recommended for accessibility)

## Accessibility Guidelines

- Ensure good lighting and clear visibility
- Use consistent background
- Frame should show interpreter from waist up
- Clear, slow signing for educational content
- Consider subtitles for better understanding

## File Size Optimization

Compress videos to reduce loading time:

```bash
# Using FFmpeg
ffmpeg -i input.mp4 -c:v libx264 -crf 28 -c:a aac -b:a 128k output.mp4
```

## Alternative: Using Placeholders

While developing, you can use placeholder videos or simply remove the video section from the result screen if videos are not available yet.
