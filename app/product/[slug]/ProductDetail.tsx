'use client'

import { useState } from 'react'
import Link from 'next/link'
import TebexButton from '@/app/components/TebexButton'
import type { Product } from '@/data/products'

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyLicense = () => {
    navigator.clipboard.writeText('LICENSE-KEY-PLACEHOLDER')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/store"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-purple-400 mb-8 transition-colors"
      >
        ← Back to Store
      </Link>

      {/* 1) Title */}
      <section className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white">{product.name}</h1>
        <p className="mt-3 text-gray-400 max-w-3xl">{product.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-purple-400/30 bg-purple-600/20 px-3 py-1 text-xs text-purple-300">
            Version: {product.version}
          </span>
          <span className="rounded-full border border-purple-400/30 bg-purple-600/20 px-3 py-1 text-xs text-purple-300">
            Status: Early Access
          </span>
          <span className="rounded-full border border-purple-400/30 bg-purple-600/20 px-3 py-1 text-xs text-purple-300">
            Last Update: {product.lastUpdate}
          </span>
        </div>
      </section>

      {/* 2) Video Preview */}
      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold text-white">Live Preview (Recorded)</h2>
        <div className="overflow-hidden rounded-2xl border border-purple-500/30 shadow-glow">
          <div className="aspect-video">
            <iframe
              src={product.videoUrl}
              title={`${product.name} live preview`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* 3) Buy Button (above fold) */}
      <section className="mb-8">
        <div className="glass rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-400">Price</p>
              <p className="text-2xl font-bold text-purple-400">{product.price}</p>
            </div>
            <TebexButton
              packageId={product.tebexPackageId}
              className="rounded-xl bg-purple-600 px-6 py-3 font-medium text-white transition-all duration-300 hover:bg-purple-500 hover:shadow-glow"
            >
              Buy Now
            </TebexButton>
          </div>
        </div>
      </section>

      {/* 4) Short Summary */}
      <section className="mb-8 glass rounded-2xl p-6">
        <h2 className="mb-3 text-xl font-semibold text-white">Short Summary</h2>
        <ul className="space-y-2 text-gray-300">
          {product.summary.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-0.5 text-purple-400">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 5) Features list */}
      <section className="mb-8 glass rounded-2xl p-6">
        <h2 className="mb-3 text-xl font-semibold text-white">Features</h2>
        <ul className="space-y-2">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-gray-400">
              <span className="mt-0.5 text-purple-400">✓</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 6) Images / gallery */}
      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold text-white">Images / Gallery</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {product.gallery.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-purple-600/20 to-purple-900/10"
            >
              <div className="absolute inset-0 flex items-center justify-center text-sm text-purple-300">
                Preview {index + 1}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7) Installation */}
      <section className="mb-8 glass rounded-2xl p-6">
        <h2 className="mb-3 text-xl font-semibold text-white">Installation</h2>
        <ol className="space-y-2 text-gray-400">
          <li>1. Download the package from your Tebex account.</li>
          <li>2. Extract it into your server resources folder.</li>
          <li>3. Add <code className="rounded bg-white/10 px-1 py-0.5">ensure your_resource_name</code> to your server.cfg.</li>
          <li>4. Configure the script settings for your server.</li>
          <li>5. Restart and verify resource startup.</li>
        </ol>
      </section>

      {/* 8) Reviews */}
      <section className="mb-8 glass rounded-2xl p-6">
        <h2 className="mb-2 text-xl font-semibold text-white">Reviews (Coming Soon)</h2>
        <p className="text-gray-400">
          This product is newly released. Early user feedback will appear here.
        </p>
      </section>

      {/* 9) Support / Discord */}
      <section className="glass rounded-2xl p-6">
        <h2 className="mb-2 text-xl font-semibold text-white">Need Help?</h2>
        <p className="mb-4 text-gray-400">Join our Discord for support and updates</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="https://discord.gg/elfira"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-center"
          >
            Join Discord
          </a>
          <TebexButton
            packageId={product.tebexPackageId}
            className="rounded-xl bg-purple-600 px-6 py-3 text-white transition-all duration-300 hover:bg-purple-500 hover:shadow-glow"
          >
            Buy Now
          </TebexButton>
          <button
            onClick={handleCopyLicense}
            className="rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-300 transition-colors hover:text-purple-300"
          >
            {copied ? '✓ Copied!' : 'Copy License Key (after purchase)'}
          </button>
          <div className="flex flex-wrap gap-2">
            {product.compatibility.map((cat) => (
              <span
                key={cat}
                className="rounded-lg border border-purple-400/30 bg-purple-600/20 px-3 py-1 text-xs capitalize text-purple-300"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
