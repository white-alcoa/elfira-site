'use client'

import Link from 'next/link'
import type { Product } from '@/data/products'

interface ProductCardProps {
  product: Product
}

function ProductImage({ product }: { product: Product }) {
  return (
    <div className="relative w-full aspect-video bg-gradient-to-br from-purple-600/20 to-purple-900/10 rounded-lg overflow-hidden border border-white/5">
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-4xl font-bold text-purple-500/30 uppercase tracking-wider">
          {product.name.split(' ')[1] || product.slug}
        </span>
      </div>
    </div>
  )
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`}>
      <article className="glass rounded-2xl overflow-hidden group p-5 sm:p-6 h-full flex flex-col animate-fade-in transition-all duration-300 hover:shadow-glow hover:border-purple-500/40">
        <ProductImage product={product} />
        <div className="mt-5 flex-1 flex flex-col">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full border border-purple-400/40 bg-purple-600/20 px-2.5 py-1 text-xs font-medium text-purple-300">
              Early Access
            </span>
            <span className="text-purple-400 font-bold text-sm shrink-0">{product.price}</span>
          </div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">
              {product.name}
            </h3>
          </div>
          <p className="text-sm leading-6 text-gray-400 line-clamp-2 mb-5 flex-1">
            {product.shortDescription}
          </p>
          <span className="text-sm text-purple-400 font-medium group-hover:underline">
            View Details →
          </span>
        </div>
      </article>
    </Link>
  )
}
