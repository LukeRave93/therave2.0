import { useState } from 'react'
import { SectionLabel, Button } from '../shared/Button'

export function RevenueCalculator() {
  const [aov, setAov] = useState(80)
  const [orders, setOrders] = useState(100)

  const monthlyBoost = Math.round((aov * orders * 52 * 0.15) / 12)
  const annualBoost = Math.round(aov * orders * 52 * 0.15)

  const formatCurrency = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 text-center">
        <SectionLabel>REVENUE CALCULATOR</SectionLabel>

        <h2 className="font-display text-[28px] md:text-[32px] text-ink mb-2 max-w-[550px] mx-auto">
          What's your referral revenue <span className="italic text-purple">actually</span> worth?
        </h2>
        <p className="text-ink-soft text-[15px] mb-10">Run the numbers before we talk pricing.</p>

        <div className="max-w-[520px] mx-auto bg-cream border border-border rounded-[20px] p-8 md:p-10">
          {/* AOV slider */}
          <div className="mb-8 text-left">
            <div className="flex justify-between mb-2">
              <label className="text-[13px] font-medium text-ink-soft">Average order value</label>
              <span className="text-[13px] font-medium text-ink">{formatCurrency(aov)}</span>
            </div>
            <input
              type="range"
              min={20}
              max={300}
              value={aov}
              onChange={(e) => setAov(Number(e.target.value))}
              className="w-full accent-purple h-2 rounded-full appearance-none bg-purple-light cursor-pointer"
            />
          </div>

          {/* Orders slider */}
          <div className="mb-8 text-left">
            <div className="flex justify-between mb-2">
              <label className="text-[13px] font-medium text-ink-soft">Weekly orders</label>
              <span className="text-[13px] font-medium text-ink">{orders}</span>
            </div>
            <input
              type="range"
              min={10}
              max={1000}
              step={10}
              value={orders}
              onChange={(e) => setOrders(Number(e.target.value))}
              className="w-full accent-purple h-2 rounded-full appearance-none bg-purple-light cursor-pointer"
            />
          </div>

          {/* Result */}
          <div className="border-t border-border pt-6 mb-6">
            <p className="text-[13px] text-ink-muted mb-1">Projected monthly referral revenue</p>
            <p className="font-display font-bold text-[42px] md:text-[48px] text-purple leading-tight">
              {formatCurrency(monthlyBoost)}
            </p>
            <p className="text-[13px] text-ink-muted mt-1">{formatCurrency(annualBoost)}/year from referrals alone</p>
          </div>

          <Button href="https://apps.shopify.com/the-rave" className="w-full justify-center">
            Start earning this
          </Button>
        </div>
      </div>
    </section>
  )
}
