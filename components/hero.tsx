'use client'

import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative min-h-[90vh] pt-32 pb-20 overflow-hidden bg-gradient-to-b from-background via-background to-card/30">
      {/* Decorative gradient circles */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Brand Badge */}
        <div className="inline-block mb-6">
          <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold border border-accent/20">
            Magnefiq
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-balance">
          <span className="text-foreground">BE SEEN</span>{' '}
          <span className="text-accent">BE CHOSEN</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-2">
          Magnefiq is a performance-focused digital marketing agency in South Delhi helping businesses grow through{' '}
          <span className="text-accent font-semibold">SEO, Social Media, Paid Advertising, and Website Development</span>. We focus on delivering measurable results that drive visibility, engagement, and long-term success.
        </p>

        {/* Location */}
        <p className="text-sm text-muted-foreground mb-8">
          Serving Greater Kailash, Saket, South Extension, Hauz Khas & Lajpat Nagar
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="/audit"
            className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            Get a Free Digital Marketing Audit
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all hover:border-accent flex items-center justify-center gap-2"
          >
            Book a Strategy Call
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </Link>
        </div>

        {/* Trust Signals */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">15+</div>
            <p className="text-xs sm:text-sm text-muted-foreground">Projects Completed</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">98%</div>
            <p className="text-xs sm:text-sm text-muted-foreground">Client Satisfaction</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">24/7</div>
            <p className="text-xs sm:text-sm text-muted-foreground">Support</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">5★</div>
            <p className="text-xs sm:text-sm text-muted-foreground">Average Rating</p>
          </div>
        </div>

        {/* Video */}
        <div className="rounded-2xl overflow-hidden border border-border/50 shadow-2xl max-w-2xl mx-auto">
          <video
            className="w-full h-full object-cover aspect-video"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/animation.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}
