import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Status',
  description: 'Elfira Studios system status and service availability.',
}

const statusItems = [
  { name: 'API', status: 'Online', color: 'text-green-400' },
  { name: 'Tebex', status: 'Online', color: 'text-green-400' },
  { name: 'Delivery', status: 'Operational', color: 'text-green-400' },
]

export default function StatusPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-white mb-2">System Status</h1>
        <p className="text-gray-400">All systems operational</p>
      </div>

      <div className="space-y-4">
        {statusItems.map((item) => (
          <div
            key={item.name}
            className="glass rounded-2xl p-6 flex items-center justify-between"
          >
            <span className="font-medium text-white">{item.name}</span>
            <span className={`font-medium ${item.color}`}>{item.status}</span>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-gray-500 text-center">
        Last updated: {new Date().toLocaleDateString('en-US', { dateStyle: 'long' })}
      </p>
    </div>
  )
}
