import type { ImageKey } from './assets';

export type ProductCategory = 'matcha' | 'coffee' | 'signature' | 'seasonal';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: ImageKey;
  // Draft copy only. No prices, ingredients or nutritional claims are invented.
  description: string;
  seasonal?: boolean;
}

export const categoryLabels: Record<ProductCategory, string> = {
  matcha: 'Matcha',
  coffee: 'Coffee',
  signature: 'Signature Sips',
  seasonal: 'Seasonal',
};

// Names come from the menu boards visible in the brand photography and mockups.
export const products: Product[] = [
  { id: 'creamy-matcha', name: 'Creamy Matcha', category: 'matcha', image: 'posterCreamyMatcha', description: 'Matcha finished with a smooth, creamy texture.' },
  { id: 'date-matcha-latte', name: 'Date Matcha Latte', category: 'seasonal', image: 'ramadanDateMatcha', description: 'Matcha latte layered over date syrup.', seasonal: true },
  { id: 'honey-americano', name: 'Honey Americano', category: 'coffee', image: 'posterHoneyAmericano', description: 'Americano sweetened with honey.' },
  { id: 'coco-catcha', name: 'Coco-Catcha', category: 'signature', image: 'cocoCatcha', description: 'Coconut drink with the Catcha engraving.' },
  { id: 'iced-matcha', name: 'Iced Matcha', category: 'matcha', image: 'matchaGloveIce', description: 'Iced matcha served over ice.' },
  { id: 'iced-coffee', name: 'Iced Coffee', category: 'coffee', image: 'icedLatteHand', description: 'Iced coffee with milk.' },
  { id: 'cotton-candy-pink', name: 'Iced Cotton Candy Pink Matcha Latte', category: 'seasonal', image: 'posterCottonCandyPink', description: 'Pink matcha latte topped with cotton candy.', seasonal: true },
];
