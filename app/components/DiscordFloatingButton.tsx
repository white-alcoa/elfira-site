'use client'

export default function DiscordFloatingButton() {
  return (
    <a
      href="https://discord.gg/elfira"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:bg-purple-500 hover:shadow-glow-lg"
    >
      Join Discord
    </a>
  )
}
