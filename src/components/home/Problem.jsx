import { SectionLabel } from '../shared/Button'

export function Problem() {
  const rows = [
    { legacy: 'Coupon codes that dilute your brand', rave: 'Referrals that start at the moment of delight' },
    { legacy: 'Portals nobody logs back into', rave: 'Post-purchase flows that feel native' },
    { legacy: 'Affiliates you\'ve never met', rave: 'Your actual customers, already converted' },
  ]

  return (
    <section className="bg-purple-light py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 text-center">
        <SectionLabel>THE OLD WAY</SectionLabel>

        <h2 className="font-display text-[28px] md:text-[32px] text-ink mb-12 max-w-[600px] mx-auto">
          Legacy affiliate tools were built for publishers, <span className="italic text-purple">not customers.</span>
        </h2>

        <div className="max-w-[800px] mx-auto bg-cream rounded-[12px] border border-border overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-2">
            <div className="px-6 py-4 bg-red-50 border-b border-border">
              <span className="text-[13px] font-medium text-red-400 uppercase tracking-wide">Legacy tools</span>
            </div>
            <div className="px-6 py-4 bg-purple-light border-b border-border border-l">
              <span className="text-[13px] font-medium text-purple uppercase tracking-wide">The Rave</span>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div key={i} className={`grid grid-cols-2 ${i < rows.length - 1 ? 'border-b border-border' : ''}`}>
              <div className="px-6 py-5 text-left">
                <p className="text-[14px] text-ink-soft leading-relaxed">{row.legacy}</p>
              </div>
              <div className="px-6 py-5 text-left border-l border-border">
                <p className="text-[14px] text-ink font-medium leading-relaxed">{row.rave}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
