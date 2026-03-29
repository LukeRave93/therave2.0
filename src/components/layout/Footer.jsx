export function Footer() {
  return (
    <footer className="bg-cream border-t border-border py-12 md:py-16">
      <div className="max-w-[1120px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <img src="/images/logo.svg" alt="The Rave" className="h-7 mb-4" />
            <p className="text-[13px] text-ink-muted mb-2">
              <a href="mailto:support@therave.co" className="hover:text-purple transition-colors">support@therave.co</a>
            </p>
            <p className="text-[12px] text-ink-muted">© {new Date().getFullYear()} The Rave. All rights reserved.</p>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-body text-[13px] font-medium text-ink mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="/privacy-policy" className="text-[13px] text-ink-muted hover:text-purple transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-[13px] text-ink-muted hover:text-purple transition-colors">Terms of Service</a></li>
              <li><a href="/terms" className="text-[13px] text-ink-muted hover:text-purple transition-colors">Customer Data</a></li>
            </ul>
          </div>

          {/* Shoppers */}
          <div>
            <h4 className="font-body text-[13px] font-medium text-ink mb-4">Shoppers</h4>
            <ul className="space-y-2">
              <li><a href="mailto:support@therave.co" className="text-[13px] text-ink-muted hover:text-purple transition-colors">Customer support</a></li>
              <li><a href="#" className="text-[13px] text-ink-muted hover:text-purple transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Merchants */}
          <div>
            <h4 className="font-body text-[13px] font-medium text-ink mb-4">Merchants</h4>
            <ul className="space-y-2">
              <li><a href="https://calendly.com/the-rave" className="text-[13px] text-ink-muted hover:text-purple transition-colors">Book a demo</a></li>
              <li><a href="https://apps.shopify.com/the-rave" className="text-[13px] text-ink-muted hover:text-purple transition-colors">Get Shopify App</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
