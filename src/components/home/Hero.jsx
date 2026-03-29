import { Button, SectionLabel } from '../shared/Button'

export function Hero() {
  return (
    <section className="bg-cream pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 text-center">
        <SectionLabel>FOR SHOPIFY BRANDS</SectionLabel>

        <h1 className="font-display font-bold text-[36px] md:text-[48px] leading-[1.15] text-ink max-w-[700px] mx-auto mb-6">
          Your best customers are already selling for you.{' '}
          <span className="italic text-purple">Start paying them for it.</span>
        </h1>

        <p className="text-ink-soft text-[15px] md:text-[16px] leading-relaxed max-w-[480px] mx-auto mb-8">
          The Rave turns post-purchase moments into referral revenue — without coupon codes, clunky portals, or customers who forget they signed up.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <Button href="https://apps.shopify.com/the-rave">
            Install on Shopify — free
          </Button>
          <Button variant="ghost" href="#features">
            See how it works
          </Button>
        </div>

        {/* Trust line */}
        <div className="flex items-center justify-center gap-2 text-[13px] text-ink-muted">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-purple" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span>4.9</span>
          <span className="text-border">·</span>
          <span>400+ Shopify brands</span>
          <span className="text-border">·</span>
          <span>30-day free trial</span>
        </div>
      </div>
    </section>
  )
}
