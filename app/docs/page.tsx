import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Documentation',
  description: 'Installation guides, dependencies, and configuration for Elfira Studios scripts.',
}

const sections = [
  {
    id: 'installation',
    title: 'Installation Guide',
    content: [
      '1. Purchase the script from our store and complete checkout via Tebex.',
      '2. Access your download from the Tebex order confirmation or your account dashboard.',
      '3. Extract the downloaded ZIP file to your server resources folder.',
      '4. Add the resource to your server.cfg: ensure your_resource_name',
      '5. Configure the config.lua or config file according to your server needs.',
      '6. Restart your FiveM server to load the resource.',
    ],
  },
  {
    id: 'dependencies',
    title: 'Dependencies',
    content: [
      'Most of our scripts require QB-Core framework. Ensure you have QB-Core properly installed.',
      'Some scripts may require oxmysql or similar database handlers.',
      'Check individual product pages for specific dependency requirements.',
      'We recommend using the latest stable versions of all dependencies.',
      'Compatibility is tested with QB-Core v2 and above.',
    ],
  },
  {
    id: 'configuration',
    title: 'Configuration',
    content: [
      'Each script includes a config.lua or equivalent configuration file.',
      'Configuration options are documented with comments in the config files.',
      'Common settings include: database connections, UI customization, and feature toggles.',
      'Always backup your config before updating to a new version.',
      'For advanced customization, refer to the inline documentation in the script files.',
    ],
  },
  {
    id: 'support',
    title: 'Support',
    content: [
      'Join our Discord server for community support and updates.',
      'Premium support is available for all purchase holders.',
      'When requesting support, include your FiveM version and relevant error logs.',
      'Check our documentation and FAQ before opening a support ticket.',
      'Updates and patches are delivered through your Tebex purchase history.',
    ],
  },
]

export default function DocsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-white mb-2">Documentation</h1>
        <p className="text-gray-400">
          Guides and resources for installing and configuring Elfira Studios scripts
        </p>
      </div>

      <div className="space-y-8">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <h2 className="text-xl font-semibold text-white mb-4">
              {section.title}
            </h2>
            <ol className="space-y-3 text-gray-400">
              {section.content.map((item, i) => (
                <li key={i} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}
