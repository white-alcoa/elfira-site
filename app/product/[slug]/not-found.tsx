import Link from 'next/link'

export default function ProductNotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-white mb-2">Product not found</h1>
      <p className="text-gray-400 mb-6">
        The product you&apos;re looking for doesn&apos;t exist or has been removed.
      </p>
      <Link href="/store" className="btn-primary inline-block">
        Browse Store
      </Link>
    </div>
  )
}
