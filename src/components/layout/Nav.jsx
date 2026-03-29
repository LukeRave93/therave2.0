import { useState } from 'react'
import { Button } from '../shared/Button'

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-border">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <img src="/images/logo.svg" alt="The Rave" className="h-8" />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-[14px] font-medium text-ink-soft hover:text-purple transition-colors">Features</a>
          <a href="#pricing" className="text-[14px] font-medium text-ink-soft hover:text-purple transition-colors">Pricing</a>
          <a href="https://calendly.com/the-rave" className="text-[14px] font-medium text-ink-soft hover:text-purple transition-colors">Book a demo</a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" href="https://apps.shopify.com/the-rave" className="text-[13px] px-4 py-2">
            Install on Shopify — free
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
          <span className={`block w-5 h-0.5 bg-ink transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-ink transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div className="md:hidden fixed inset-0 top-16 bg-cream z-40 flex flex-col items-center justify-center gap-8">
          <a href="#features" onClick={() => setOpen(false)} className="text-xl font-medium text-ink hover:text-purple">Features</a>
          <a href="#pricing" onClick={() => setOpen(false)} className="text-xl font-medium text-ink hover:text-purple">Pricing</a>
          <a href="https://calendly.com/the-rave" className="text-xl font-medium text-ink hover:text-purple">Book a demo</a>
          <Button href="https://apps.shopify.com/the-rave">Install on Shopify — free</Button>
        </div>
      )}
    </nav>
  )
}
