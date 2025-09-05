# Trading Card Images

This folder is for your trading card images that will be displayed as background elements on the homepage.

## How to Add Images

1. **Add your card images** to this folder (`public/cards/`)
2. **Naming convention**: Use the pattern `card-1.jpg`, `card-2.png`, etc.
   - Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`
   - Examples: `card-1.jpg`, `card-2.png`, `card-3.webp`

## Recommended Image Specs

- **Aspect ratio**: 2.5:3.5 (standard trading card ratio)
- **Size**: 150px x 210px (or any multiple of this ratio)
- **File size**: Keep under 500KB each for optimal performance
- **Quality**: Medium to high quality JPEGs work best

## Current Setup

- The app will look for images named `card-1.jpg` through `card-30.jpg`
- If local images aren't found, it will fallback to placeholder images
- Images are automatically styled with:
  - Random rotation and scaling
  - Grayscale and brightness filters
  - Hover effects

## Customization

To change the naming pattern or add more images, edit:
- `src/lib/cardImages.ts` - Update the image generation logic
- `src/app/page.tsx` - Modify how images are displayed

## Examples of Good Card Images

- Baseball cards (Topps, Panini, etc.)
- Basketball cards (NBA Hoops, Prizm, etc.)  
- Football cards (Score, Select, etc.)
- Pokemon cards
- Magic: The Gathering cards
- Any collectible trading cards

Just make sure they're high enough resolution to look good at small sizes!
