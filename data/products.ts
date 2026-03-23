export type ProductCategory = 'qbcore' | 'standalone' | 'esx'

export interface Product {
  id: string
  name: string
  slug: string
  price: string
  description: string
  shortDescription: string
  features: string[]
  summary: string[]
  category: ProductCategory
  tebexPackageId: string
  image: string
  gallery: string[]
  videoUrl: string
  version: string
  lastUpdate: string
  featured?: boolean
  compatibility: ProductCategory[]
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Elfira Inventory',
    slug: 'elfira_inventory',
    price: '$49.99',
    description: 'A high-performance, fully customizable inventory system for FiveM servers. Built from the ground up for production use with QB-Core framework.',
    shortDescription: 'Professional inventory system with drag-and-drop, stacking, and full customization.',
    features: [
      'Drag and drop interface with smooth animations',
      'Item stacking with configurable limits',
      'Weight-based inventory system',
      'Hotbar with keybind support',
      'Search and filter functionality',
      'Full NUI customization',
      'Optimized for 128+ slot inventories',
      'MySQL/MariaDB support',
    ],
    summary: [
      'Fully optimized for QB-Core production servers',
      'Clean and modular resource structure',
      'Fast and simple setup workflow',
      'Regular compatibility updates',
    ],
    category: 'qbcore',
    tebexPackageId: 'elfira_inventory_package',
    image: '/images/elfira-inventory.png',
    gallery: ['/images/elfira-inventory.png', '/images/elfira-garage.png'],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    version: 'v1.0.0',
    lastUpdate: new Date().toLocaleDateString('en-US', { dateStyle: 'long' }),
    featured: true,
    compatibility: ['qbcore'],
  },
  {
    id: '2',
    name: 'Elfira Garage',
    slug: 'elfira_garage',
    price: '$39.99',
    description: 'Complete vehicle garage and impound system with multi-location support. Manage vehicle storage, retrieval, and impound with a polished UI.',
    shortDescription: 'Multi-location garage system with impound and vehicle management.',
    features: [
      'Multiple garage locations',
      'Impound system with fees',
      'Vehicle state persistence',
      'Customizable garage zones',
      'Admin management panel',
      'Job-restricted garages',
      'Vehicle transfer between garages',
      'Clean, responsive NUI',
    ],
    summary: [
      'Reliable multi-garage support',
      'Modular zones and permissions',
      'Simple installation and tuning',
      'Built for smooth RP experience',
    ],
    category: 'qbcore',
    tebexPackageId: 'elfira_garage_package',
    image: '/images/elfira-garage.png',
    gallery: ['/images/elfira-garage.png', '/images/elfira-hud.png'],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    version: 'v1.0.0',
    lastUpdate: new Date().toLocaleDateString('en-US', { dateStyle: 'long' }),
    featured: true,
    compatibility: ['qbcore'],
  },
  {
    id: '3',
    name: 'Elfira HUD',
    slug: 'elfira_hud',
    price: '$29.99',
    description: 'Modern, minimal HUD with status bars, vehicle HUD, and full customization. Standalone or QB-Core compatible.',
    shortDescription: 'Modern HUD with status bars and vehicle display.',
    features: [
      'Health, armor, hunger, thirst bars',
      'Vehicle speed and fuel display',
      'Minimap integration',
      'Voice proximity indicator',
      'Configurable positioning',
      'Low resource usage',
      'QB-Core & Standalone support',
      'Responsive design',
    ],
    summary: [
      'Lightweight and performance focused',
      'Clean modern HUD elements',
      'Easy integration and configuration',
      'Frequent quality-of-life updates',
    ],
    category: 'standalone',
    tebexPackageId: 'elfira_hud_package',
    image: '/images/elfira-hud.png',
    gallery: ['/images/elfira-hud.png', '/images/elfira-inventory.png'],
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    version: 'v1.0.0',
    lastUpdate: new Date().toLocaleDateString('en-US', { dateStyle: 'long' }),
    featured: true,
    compatibility: ['qbcore', 'standalone'],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getProductsByCategory(category: ProductCategory | 'all'): Product[] {
  if (category === 'all') return products
  return products.filter((p) => p.category === category || p.compatibility.includes(category))
}
