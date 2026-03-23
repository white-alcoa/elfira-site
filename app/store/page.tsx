'use client'

import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { products, type ProductCategory } from '@/data/products'

const categories: { value: ProductCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'qbcore', label: 'QBCore' },
  { value: 'standalone', label: 'Standalone' },
]

export default function StorePage() {
  const [category, setCategory] = useState<ProductCategory | 'all'>('all')

  const filteredProducts =
    category === 'all'
      ? products
      : products.filter(
          (p) => p.category === category || p.compatibility.includes(category)
        )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Store</h1>
        <p className="text-gray-400">Browse our premium FiveM scripts</p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              category === cat.value
                ? 'bg-purple-600 text-white shadow-glow'
                : 'glass text-gray-400 hover:text-white glass-hover'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-gray-400 text-center py-12">No products in this category.</p>
      )}
    </div>
  )
}
