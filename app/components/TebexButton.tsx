'use client'

interface TebexButtonProps {
  packageId: string
  className?: string
  children?: React.ReactNode
}

declare global {
  interface Window {
    TebexCheckout?: {
      open: (options: { ident: string }) => void
    }
  }
}

export default function TebexButton({ packageId, className = '', children = 'Buy Now' }: TebexButtonProps) {
  const handleClick = () => {
    if (typeof window !== 'undefined' && window.TebexCheckout) {
      window.TebexCheckout.open({ ident: packageId })
    }
  }

  return (
    <button
      onClick={handleClick}
      className={className || 'btn-primary w-full sm:w-auto'}
    >
      {children}
    </button>
  )
}
