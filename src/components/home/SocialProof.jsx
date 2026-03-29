export function SocialProof() {
  const logos = [
    { src: '/images/logo-feat.png', alt: 'Feat Clothing' },
    { src: '/images/logo-halfday.png', alt: 'Halfday' },
    { src: '/images/logo-stakt.png', alt: 'Stakt' },
  ]

  return (
    <section className="bg-surface py-10 border-y border-border">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12 text-center">
        <p className="text-[13px] text-ink-muted mb-6 tracking-wide">
          Trusted by brands doing real revenue on Shopify
        </p>
        <div className="flex items-center justify-center gap-10 md:gap-16 flex-wrap">
          {logos.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              className="h-7 md:h-8 opacity-50 grayscale object-contain"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
