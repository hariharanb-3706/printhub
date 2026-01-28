
import { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Leather Notebook',
    price: 24.99,
    category: 'Stationery',
    imageUrl: 'https://picsum.photos/seed/notebook/600/800',
    shopName: 'The Print Bar Downtown',
    description: 'A luxurious A5 notebook featuring 120gsm ivory paper, perfect for fountain pens and artistic sketching. The handcrafted leather cover ensures durability and style.',
    specifications: [
      { label: 'Paper Weight', value: '120 GSM' },
      { label: 'Dimensions', value: '148 x 210 mm' },
      { label: 'Pages', value: '192 Lined Pages' },
      { label: 'Material', value: 'Genuine Leather' }
    ]
  },
  {
    id: '2',
    name: 'Architectural Plan Printing',
    price: 12.50,
    category: 'Prints',
    imageUrl: 'https://picsum.photos/seed/print/600/800',
    shopName: 'Blueprint Specialists',
    description: 'High-precision wide format prints for architects, engineers, and designers. Sharp lines and accurate scaling on premium bond paper.',
    specifications: [
      { label: 'Paper Type', value: 'Bond Paper' },
      { label: 'Format', value: 'A1 (594 x 841 mm)' },
      { label: 'Color', value: 'Monochrome/Color' },
      { label: 'Finish', value: 'Matte' }
    ]
  },
  {
    id: '3',
    name: 'Ergonomic Desktop Organizer',
    price: 35.00,
    category: 'Essentials',
    imageUrl: 'https://picsum.photos/seed/organizer/600/800',
    shopName: 'Office Plus Express',
    description: 'Declutter your workspace with our minimalist wood-grain organizer. Features compartments for pens, business cards, and smartphones.',
    specifications: [
      { label: 'Material', value: 'Oak Wood' },
      { label: 'Size', value: '30 x 15 x 10 cm' },
      { label: 'Weight', value: '850g' },
      { label: 'Warranty', value: '1 Year' }
    ]
  },
  {
    id: '4',
    name: 'Calligraphy Set (Beginner)',
    price: 42.00,
    category: 'Stationery',
    imageUrl: 'https://picsum.photos/seed/calligraphy/600/800',
    shopName: 'Ink & Quill Stationers',
    description: 'Everything you need to start your calligraphy journey. Includes 3 nib sizes, waterproof ink, and an instructional guidebook.',
    specifications: [
      { label: 'Nibs', value: 'Fine, Medium, Broad' },
      { label: 'Ink', value: '30ml Obsidian Black' },
      { label: 'Holder', value: 'Rosewood' },
      { label: 'Level', value: 'Beginner' }
    ]
  },
  {
    id: '5',
    name: 'Custom Glossy Business Cards',
    price: 15.00,
    category: 'Prints',
    imageUrl: 'https://picsum.photos/seed/bizcards/600/800',
    shopName: 'PrintHub Main Street',
    description: 'Leave a lasting impression with high-gloss business cards. Premium cardstock with UV coating for a vibrant and professional look.',
    specifications: [
      { label: 'Quantity', value: '100 Units' },
      { label: 'Cardstock', value: '350 GSM' },
      { label: 'Coating', value: 'High Gloss UV' },
      { label: 'Corners', value: 'Standard Square' }
    ]
  },
  {
    id: '6',
    name: 'Bamboo Eco-Friendly Pen',
    price: 8.99,
    category: 'Essentials',
    imageUrl: 'https://picsum.photos/seed/eco-pen/600/800',
    shopName: 'EcoPrint Solutions',
    description: 'Sustainable writing instruments made from renewable bamboo. Refillable design reduces plastic waste without sacrificing quality.',
    specifications: [
      { label: 'Casing', value: 'Natural Bamboo' },
      { label: 'Refill', value: 'G2 Standard' },
      { label: 'Ink Color', value: 'Blue' },
      { label: 'Grip', value: 'Non-slip Texture' }
    ]
  }
];
