export function Button({ children, href, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center font-body font-medium transition-all duration-200 cursor-pointer'
  const variants = {
    primary: 'bg-purple text-white rounded-[10px] px-6 py-3 text-[15px] hover:bg-purple-dark',
    ghost: 'bg-transparent border border-border text-ink rounded-[10px] px-6 py-3 text-[15px] hover:border-purple hover:text-purple',
    text: 'text-purple text-[15px] hover:underline',
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} {...props}>
        {children}
      </a>
    )
  }

  return <button className={classes} {...props}>{children}</button>
}

export function SectionLabel({ children }) {
  return (
    <span className="inline-block text-[12px] font-body font-medium uppercase tracking-[0.1em] text-purple mb-4">
      {children}
    </span>
  )
}
