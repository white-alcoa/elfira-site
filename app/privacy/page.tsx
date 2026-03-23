import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
}

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-white mb-8">Privacy Policy</h1>
      <div className="glass rounded-2xl p-8 text-gray-400 space-y-6">
        <p>Last updated: March 2026</p>
        <p>
          Elfira Group (&quot;we&quot;, &quot;our&quot;) respects your privacy. This policy describes how we collect, use, and protect your information when you use elfiragroup.com and our services.
        </p>
        <p>
          We collect minimal data necessary for order processing via Tebex. Payment information is handled securely by Tebex and is not stored on our servers.
        </p>
        <p>
          For questions about this policy, contact us via our Discord server.
        </p>
      </div>
    </div>
  )
}
