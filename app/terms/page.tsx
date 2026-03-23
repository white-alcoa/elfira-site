import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
}

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-white mb-8">Terms of Service</h1>
      <div className="glass rounded-2xl p-8 text-gray-400 space-y-6">
        <p>Last updated: March 2026</p>
        <p>
          By purchasing and using Elfira Studios scripts, you agree to these terms. Scripts are licensed for use on your FiveM server(s) only. Redistribution or resale is prohibited.
        </p>
        <p>
          We provide updates and support as described on product pages. Refunds are handled per Tebex policy.
        </p>
        <p>
          For questions, contact us via our Discord server.
        </p>
      </div>
    </div>
  )
}
