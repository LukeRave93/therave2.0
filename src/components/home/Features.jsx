import { SectionLabel, Button } from '../shared/Button'

export function Features() {
  const cards = [
    {
      icon: (
        <svg className="w-8 h-8 text-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
        </svg>
      ),
      title: 'Refer a friend',
      desc: 'Post-purchase share flows that feel native, not bolted-on. Customers share because the moment is right — not because you begged.',
    },
    {
      icon: (
        <svg className="w-8 h-8 text-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Earn & redeem',
      desc: 'Rewards your customers actually want — instant payouts, store credit, or cash. No points programs nobody understands.',
    },
    {
      icon: (
        <svg className="w-8 h-8 text-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
        </svg>
      ),
      title: 'Create content',
      desc: 'Turn shares and reviews into UGC your paid ads team will actually use. Real customers, real content, real performance.',
    },
  ]

  return (
    <section id="features" className="bg-cream py-16 md:py-24">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 text-center">
        <SectionLabel>HOW IT WORKS</SectionLabel>

        <h2 className="font-display text-[28px] md:text-[32px] text-ink mb-12 max-w-[550px] mx-auto">
          Three jobs. One <span className="italic text-purple">platform.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div key={card.title} className="bg-cream border border-border rounded-[12px] p-8 text-left hover:border-purple-mid transition-colors">
              <div className="mb-4">{card.icon}</div>
              <h3 className="font-body text-[16px] font-medium text-ink mb-2">{card.title}</h3>
              <p className="text-[14px] text-ink-soft leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Button href="https://apps.shopify.com/the-rave">Install on Shopify — free</Button>
        </div>
      </div>
    </section>
  )
}
