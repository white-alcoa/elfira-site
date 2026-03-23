import Link from 'next/link'
import ProductCard from './components/ProductCard'
import { getFeaturedProducts } from '@/data/products'

const features = [
  {
    title: 'Optimized Performance',
    description: 'Built for production servers with minimal resource usage and maximum FPS.',
  },
  {
    title: 'Secure & Escrow Protected',
    description: 'All purchases protected through Tebex with secure delivery.',
  },
  {
    title: 'Easy Integration',
    description: 'Drop-in installation with clear documentation and configs.',
  },
  {
    title: 'Active Support',
    description: 'Join our Discord for dedicated support and updates.',
  },
]

const trustBadges = [
  'QB-Core Optimized',
  'Escrow Protected (CFX)',
  'Instant Delivery via Tebex',
  'Active Support',
]

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-3xl animate-fade-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Premium FiveM &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
                QB-Core Scripts
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-400">
              High-performance scripts built for production servers
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/store" className="btn-primary">
                View Store
              </Link>
              <a
                href="https://discord.gg/elfira"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Join Discord
              </a>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {trustBadges.map((badge) => (
                <div key={badge} className="glass rounded-xl px-4 py-2 text-sm text-gray-200">
                  <span className="mr-2 text-purple-400">✔</span>
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12">
            Why Choose Elfira
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="glass rounded-2xl p-6 glass-hover animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Featured Products
            </h2>
            <Link
              href="/store"
              className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
