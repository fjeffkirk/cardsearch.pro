// Utility to generate card image paths
// Add your card images to /public/cards/ folder
// Supported formats: .jpg, .jpeg, .png, .webp

export function generateCardImagePaths(count: number = 40): string[] {
  const cardPaths: string[] = [];
  
  // Generate paths for potential card images
  // You can add your card images with these naming patterns:
  // card-1.jpg, card-2.png, etc.
  // Or specific names like: trout-2023.jpg, jordan-rookie.png, etc.
  
  for (let i = 1; i <= count; i++) {
    // Try different possible file extensions
    const extensions = ['jpg', 'jpeg', 'png', 'webp'];
    const baseNames = [
      `card-${i}`,
      `trading-card-${i}`,
      `sports-card-${i}`,
    ];
    
    // For now, we'll use a simple pattern
    // You can customize this based on your actual file names
    cardPaths.push(`/cards/card-${i}.jpg`);
  }
  
  return cardPaths;
}

// Fallback images in case local images aren't available yet
export const fallbackCardImages = [
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=150&h=210&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=150&h=210&fit=crop',
];

// Function to get available card images
export function getCardImages(): string[] {
  // List of actual card images in the folder
  // UPDATE THIS LIST when you add new cards to the /public/cards/ folder
  const actualCardImages = [
    '/cards/1.png',
    '/cards/2.png',
    '/cards/4.png',
    '/cards/babe.png',
    '/cards/blast.png',
    '/cards/brady.png',
    '/cards/caleb.png',
    '/cards/char1.png',
    '/cards/char2.png',
    '/cards/charmander.png',
    '/cards/griffey.png',
    '/cards/honus.png',
    '/cards/jayden.png',
    '/cards/judge.png',
    '/cards/larry.png',
    '/cards/lebron.png',
    '/cards/lotus.png',
    '/cards/luka.png',
    '/cards/mantle.png',
    '/cards/mikey.png',
    '/cards/mox.png',
    '/cards/ohtani.png',
    '/cards/pikachu.png',
    '/cards/robinson.png',
    '/cards/soldier.png',
    '/cards/thunder.png',
    '/cards/wayne.png',
  ];
  
  // Return each card only once
  return actualCardImages;
}

// Generate non-overlapping random positions for cards
export function generateCardPositions(cardCount: number): Array<{top: string, left: string, rotation: number, scale: number}> {
  const positions = [];
  const usedPositions: Array<{top: number, left: number, width: number, height: number}> = [];
  
  // Adjust spacing based on number of cards
  const minVerticalSpacing = cardCount > 20 ? 12 : 15; // Tighter spacing for more cards
  const minHorizontalSpacing = cardCount > 20 ? 8 : 12;
  
  for (let i = 0; i < cardCount; i++) {
    let attempts = 0;
    let newPosition;
    let isOverlapping = true;
    
    // Try to find a non-overlapping position
    while (isOverlapping && attempts < 100) { // Increased attempts
      const top = Math.random() * 75 + 5; // 5% to 80% from top (increased range)
      const left = Math.random() * 85 + 2; // 2% to 87% from left (increased range)
      const scale = 0.7 + Math.random() * 0.4; // 0.7 to 1.1 scale
      const rotation = Math.random() * 24 - 12; // -12 to +12 degrees
      
      // Calculate approximate card dimensions with rotation and scale
      const cardWidth = 8 * scale; // Approximate % width
      const cardHeight = 11 * scale; // Approximate % height
      
      // Check if this position overlaps with existing cards
      isOverlapping = usedPositions.some(existing => {
        const topDiff = Math.abs(top - existing.top);
        const leftDiff = Math.abs(left - existing.left);
        
        // More precise overlap detection considering card size and rotation
        const minTopSpacing = (cardHeight + existing.height) / 2 + minVerticalSpacing;
        const minLeftSpacing = (cardWidth + existing.width) / 2 + minHorizontalSpacing;
        
        return topDiff < minTopSpacing && leftDiff < minLeftSpacing;
      });
      
      if (!isOverlapping) {
        newPosition = { 
          top, 
          left, 
          width: 8 * scale, 
          height: 11 * scale,
          rotation,
          scale
        };
        usedPositions.push(newPosition);
      }
      
      attempts++;
    }
    
    // If we couldn't find a non-overlapping position, use a more systematic grid
    if (!newPosition) {
      const gridCols = Math.ceil(Math.sqrt(cardCount * 1.2)); // Slightly more columns
      const gridRows = Math.ceil(cardCount / gridCols);
      const row = Math.floor(i / gridCols);
      const col = i % gridCols;
      
      // Add some randomness to grid positions
      const baseTop = 8 + (row * (75 / gridRows));
      const baseLeft = 5 + (col * (80 / gridCols));
      const randomOffsetTop = (Math.random() - 0.5) * 8; // ±4% random offset
      const randomOffsetLeft = (Math.random() - 0.5) * 8; // ±4% random offset
      
      newPosition = {
        top: Math.max(5, Math.min(80, baseTop + randomOffsetTop)),
        left: Math.max(2, Math.min(85, baseLeft + randomOffsetLeft)),
        width: 8,
        height: 11,
        rotation: Math.random() * 20 - 10,
        scale: 0.8 + Math.random() * 0.3,
      };
    }
    
    positions.push({
      top: `${newPosition.top}%`,
      left: `${newPosition.left}%`,
      rotation: newPosition.rotation,
      scale: newPosition.scale,
    });
  }
  
  return positions;
}

// Helper function to add a new card (call this when you want to add cards programmatically)
export function addCardToList(filename: string): void {
  console.log(`To add ${filename}, update the actualCardImages array in src/lib/cardImages.ts`);
}
