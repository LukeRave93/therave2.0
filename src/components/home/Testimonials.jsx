import { SectionLabel } from '../shared/Button'

export function Testimonials() {
  const testimonials = [
    {
      quote: 'We went from 3% referral revenue to 18% in 90 days. The Rave paid for itself in the first week.',
      name: 'Sarah M.',
      brand: 'Feat Clothing',
      context: '2,000+ orders/month · Apparel',
      initials: 'SM',
    },
    {
      quote: 'I was worried customers wouldn\'t actually share, but we had 40 referrals in the first week. The post-purchase timing is everything.',
      name: 'James K.',
      brand: 'Halfday',
      context: '500+ orders/month · Bags & Accessories',
      initials: 'JK',
    },
  ]

  const stats = [
    { number: '15%', label: 'Average share rate across merchants' },
    { number: '4 min', label: 'Average install time on Shopify' },
    { number: '$2.4M', label: 'Referral revenue driven this year' },
  ]

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 text-center">
        <SectionLabel>REAL BRANDS. REAL NUMBERS.</SectionLabel>

        <h2 className="font-display text-[28px] md:text-[32px] text-ink mb-12">
          Don't take our word for it.
        </h2>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-[600px] mx-auto mb-12 bg-surface rounded-[12px] p-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display font-bold text-[28px] md:text-[32px] text-purple">{stat.number}</p>
              <p className="text-[12px] text-ink-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-[800px] mx-auto">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-cream border border-border rounded-[16px] p-6 md:p-8 text-left">
              <p className="font-display italic text-[18px] md:text-[20px] text-ink leading-relaxed mb-6">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-light flex items-center justify-center text-[13px] font-medium text-purple">
                  {t.initials}
                </div>
                <div>
                  <p className="text-[14px] font-medium text-ink">{t.name}</p>
                  <p className="text-[12px] text-ink-muted">{t.brand} · {t.context}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
