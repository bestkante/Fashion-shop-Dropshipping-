
import { Category, Product, ProductStatus } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Silk Evening Gown',
    category: Category.WOMEN,
    price: 299,
    description: 'A luxurious silk gown perfect for formal events. Features a sleek silhouette and delicate straps.',
    images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800'],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Midnight Blue', 'Emerald', 'Classic Black'],
    rating: 4.8,
    isNew: true,
    status: ProductStatus.APPROVED,
    vendorName: 'VOGUE Official'
  },
  {
    id: '2',
    name: 'Tailored Wool Overcoat',
    category: Category.MEN,
    price: 450,
    description: 'Classic wool overcoat with a modern tailored fit. Designed for warmth and timeless style.',
    images: ['https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Camel', 'Charcoal', 'Navy'],
    rating: 4.9,
    status: ProductStatus.APPROVED,
    vendorName: 'VOGUE Official'
  }
];

export const MARKETPLACE_PRODUCTS: Product[] = [
  {
    id: 'm1',
    name: 'Oversized Streetwear Hoodie',
    category: Category.MEN,
    price: 85,
    vendorPrice: 45,
    commission: 40,
    description: 'Heavyweight cotton hoodie with a dropped shoulder fit. Perfect for high-end streetwear drops.',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Jet Black', 'Heather Grey', 'Sage'],
    rating: 4.5,
    vendorName: 'Global Garments Co.',
    isImported: false,
    status: ProductStatus.APPROVED,
    isNew: true
  },
  {
    id: 'm2',
    name: 'Minimalist Tote Bag',
    category: Category.ACCESSORIES,
    price: 45,
    vendorPrice: 15,
    commission: 30,
    description: 'Eco-friendly canvas tote with reinforced handles. A versatile accessory for every store.',
    images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'],
    sizes: ['One Size'],
    colors: ['Natural', 'Olive'],
    rating: 4.3,
    vendorName: 'EcoVendor Int.',
    isImported: false,
    status: ProductStatus.APPROVED
  },
  {
    id: 'm3',
    name: 'Retro Platform Loafers',
    category: Category.SHOES,
    price: 140,
    vendorPrice: 80,
    commission: 60,
    description: 'Chunky platform loafers with a polished finish. Inspired by vintage Italian designs.',
    images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800'],
    sizes: ['37', '38', '39', '40', '41'],
    colors: ['Burgundy', 'Black'],
    rating: 4.7,
    vendorName: 'Milan Styles',
    isImported: false,
    status: ProductStatus.APPROVED,
    isNew: true
  },
  {
    id: 'm4',
    name: 'Premium Leather Wallet',
    category: Category.ACCESSORIES,
    price: 120,
    vendorPrice: 40,
    commission: 80,
    description: 'Genuine full-grain leather wallet with multiple card slots and RFID protection.',
    images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800'],
    sizes: ['N/A'],
    colors: ['Cognac', 'Black'],
    rating: 4.9,
    vendorName: 'Heritage Goods',
    isImported: false,
    status: ProductStatus.APPROVED
  }
];
