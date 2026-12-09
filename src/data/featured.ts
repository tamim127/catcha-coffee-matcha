import { images } from './assets';
import type { ProductCategory } from './products';

export type Tone = 'green' | 'pink' | 'amber' | 'cream';

export interface FeaturedDrink {
  label: string;
  name: string;
  img: string;
  tone: Tone;
  alt: string;
  category: ProductCategory;
}

/* The six featured drinks, in the order and colour tones of the reference designs. */
export const featuredDrinks: FeaturedDrink[] = [
  { label: 'Creamy', name: 'Matcha', img: images.creamyMatchaCup, tone: 'green', alt: 'Creamy matcha in a Catcha cup', category: 'matcha' },
  { label: 'Date', name: 'Matcha Latte', img: images.dateMatchaLatte, tone: 'pink', alt: 'Date matcha latte with dates', category: 'seasonal' },
  { label: 'Honey', name: 'Americano', img: images.posterHoneyAmericano, tone: 'amber', alt: 'Honey Americano over ice', category: 'coffee' },
  { label: 'Coco-', name: 'Catcha', img: images.cocoCatcha, tone: 'cream', alt: 'Coco-Catcha coconut drink', category: 'signature' },
  { label: 'Iced', name: 'Matcha', img: images.icedMatchaGarden, tone: 'green', alt: 'Iced matcha held in a pink glove', category: 'matcha' },
  { label: 'Iced', name: 'Coffee', img: images.icedCoffeeGlove, tone: 'amber', alt: 'Iced coffee latte held in a pink glove', category: 'coffee' },
];

export const momentPhotos = [
  { src: images.coconutMatchaPour, alt: 'Matcha poured over coconut halves' },
  { src: images.coffeeTexture, alt: 'Iced coffee close-up' },
  { src: images.pinkCupGlove, alt: 'Matcha in a pink-lid Catcha cup' },
  { src: images.cottonCandyCup, alt: 'Pink cotton candy matcha' },
  { src: images.icedMatchaTop, alt: 'Iced matcha from above' },
  { src: images.icedCoffeeTop, alt: 'Iced coffee from above' },
  { src: images.matchaGloveIce, alt: 'Iced matcha held in a glove' },
  { src: images.dateMatchaLatte, alt: 'Date matcha latte' },
  { src: images.cocoCatcha, alt: 'Coco-Catcha coconut drink' },
];
