import { SectionLabel, Button } from '../shared/Button'

export function Pricing() {
  const tiers = [
    {
      name: 'Premium',
      price: '$59',
      period: '/mo',
      commission: '2.5% commission',
      description: 'Everything you need to launch referrals today.',
      features: ['Post-purchase referral flows', 'Automated payouts', 'Basic analytics', 'Email support'],
      cta: 'Start free trial',
      ctaHref: 'https://apps.shopify.com/the-rave',
      featured: false,
    },
    {
      name: 'Rave Plus',
      price: '$199',
      period: '/mo',
      commission: '1% commission',
      description: 'For brands scaling referral revenue seriously.',
      features: ['Everything in Premium', 'Advanced gamification', 'UGC content tools', 'Priority support', 'Custom branding'],
      cta: 'Start free trial',
      ctaHref: 'https://apps.shopify.com/the-rave',
      featured: true,
      badge: 'Most popular',
    },
    {
      name: 'Full Service',
      price: '$599',
      period: '/mo',
      commission: '0.5% commission',
      description: 'Dedicated growth manager included.',
      features: ['Everything in Rave Plus', 'Dedicated growth manager', 'Custom integrations', 'Strategy & reporting', 'Influencer identification'],
      cta: 'Book a demo',
      ctaHref: 'https://calendly.com/the-rave',
      featured: false,
    },
  ]

  return (
    <section id="pricing" className="bg-cream py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 text-center">
        <SectionLabel>PRICING</SectionLabel>

        <h2 className="font-display text-[28px] md:text-[32px] text-ink mb-2">
          Pricing that <span className="italic text-purple">scales</span> with you.
        </h2>
        <p className="text-ink-soft text-[15px] mb-12">All plans include a 30-day free trial. No card required.</p>

        <div className="grid md:grid-cols-3 gap-6 max-w-[960px] mx-auto items-start">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-[20px] p-8 text-left relative ${
                tier.featured
                  ? 'bg-purple text-white border-2 border-purple'
                  : 'bg-cream border border-border'
              }`}
            >
              {tier.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-light text-purple text-[11px] font-medium px-3 py-1 rounded-full">
                  {tier.badge}
                </span>
              )}

              <h3 className={`font-body text-[16px] font-medium mb-1 ${tier.featured ? 'text-white' : 'text-ink'}`}>
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className={`font-display font-bold text-[36px] ${tier.featured ? 'text-white' : 'text-ink'}`}>
                  {tier.price}
                </span>
                <span className={`text-[14px] ${tier.featured ? 'text-white/70' : 'text-ink-muted'}`}>
                  {tier.period}
                </span>
              </div>
              <p className={`text-[13px] mb-4 ${tier.featured ? 'text-purple-mid' : 'text-purple'}`}>
                {tier.commission}
              </p>
              <p className={`text-[14px] mb-6 leading-relaxed ${tier.featured ? 'text-white/80' : 'text-ink-soft'}`}>
                {tier.description}
              </p>

              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2 text-[13px] ${tier.featured ? 'text-white/90' : 'text-ink-soft'}`}>
                    <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.featured ? 'text-purple-mid' : 'text-purple'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                href={tier.ctaHref}
                variant={tier.featured ? 'ghost' : 'primary'}
                className={`w-full justify-center ${tier.featured ? 'border-white/30 text-white hover:bg-white/10 hover:border-white hover:text-white' : ''}`}
              >
                {tier.cta}
              </Button>

              {tier.featured && (
                <p className="text-[11px] text-white/50 text-center mt-3">30-day risk-free trial</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
