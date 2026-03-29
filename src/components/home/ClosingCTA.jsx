import { Button } from '../shared/Button'

export function ClosingCTA() {
  return (
    <section className="bg-ink py-20 md:py-28">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 text-center">
        <span className="inline-block text-[12px] font-body font-medium uppercase tracking-[0.1em] text-purple-mid mb-6">
          READY TO START?
        </span>

        <h2 className="font-display text-[28px] md:text-[36px] text-white leading-tight max-w-[600px] mx-auto mb-8">
          Every week without referrals is revenue{' '}
          <span className="italic text-purple-mid">someone else is collecting.</span>
        </h2>

        <Button href="https://apps.shopify.com/the-rave" className="mb-6">
          Install on Shopify — free
        </Button>

        <div className="flex items-center justify-center gap-4 text-[13px] text-ink-muted mt-6">
          <span>No card required</span>
          <span className="text-ink-muted/30">·</span>
          <span>Installs in 4 minutes</span>
          <span className="text-ink-muted/30">·</span>
          <span>Cancel anytime</span>
        </div>
      </div>
    </section>
  )
}
