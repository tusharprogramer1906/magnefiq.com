import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Presence & Team | Magnefiq – Global Digital Marketing Agency',
  description: 'Magnefiq is a global digital marketing agency with headquarters in India. We serve businesses worldwide with expert SEO, paid ads, social media, and web development.',
  keywords: ['digital marketing agency', 'global SEO', 'performance marketing', 'digital marketing'],
  alternates: {
    canonical: './',
  },
}

const capabilities = [
  {
    name: 'SEO & Search Visibility',
    description: 'Rank higher on Google and dominate search results in your target markets. On-page optimization, technical SEO, and link building.',
  },
  {
    name: 'Paid Advertising',
    description: 'ROI-driven Google Ads and social media campaigns that deliver qualified leads and measurable conversions.',
  },
  {
    name: 'Social Media Marketing',
    description: 'Build brand presence on Instagram, Facebook, and LinkedIn with strategic content and targeted ad campaigns.',
  },
  {
    name: 'Website Development',
    description: 'SEO-optimized, mobile-first, conversion-focused websites that generate leads and sales.',
  },
  {
    name: 'Branding & Content',
    description: 'Distinctive brand identity and compelling content that resonates with your target audience.',
  },
  {
    name: 'Marketing Automation',
    description: 'Automate lead nurturing, email sequences, and workflows to scale growth without scaling headcount.',
  },
]

const services = [
  'SEO & Local Search Optimization',
  'Google Business Profile Management',
  'Social Media Marketing & Ads',
  'Google Ads & PPC Campaigns',
  'Website Design & Development',
  'Content Marketing & Creation',
  'Email Marketing Automation',
  'Branding & Brand Development',
]

export default function LocationsPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-background via-background to-card/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Our Presence & <span className="text-accent">Team</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Magnefiq is a global digital marketing agency with headquarters in India. We serve growth-focused businesses worldwide with expert SEO, paid advertising, social media marketing, and high-converting websites.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Schedule a Consultation
            </Link>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-4">
              How We Help Businesses <span className="text-accent">Worldwide</span>
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
              From startups to established brands, we deliver performance-driven digital marketing that scales with your growth.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities.map((item) => (
                <div key={item.name} className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <h3 className="text-2xl font-bold">{item.name}</h3>
                  </div>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Services We <span className="text-accent">Offer</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {services.map((service) => (
                <Link key={service} href={service === 'SEO & Local Search Optimization' ? '/services/seo' : '/contact'} className="group">
                  <div className="bg-background rounded-lg p-6 border border-border hover:border-accent/30 transition-colors h-full flex items-center justify-center text-center cursor-pointer">
                    <p className="font-semibold group-hover:text-accent transition-colors">{service}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Magnefiq */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Why Choose <span className="text-accent">Magnefiq</span>
            </h2>
            <div className="space-y-6">
              <div className="bg-card rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-3">Dominate Search Results</h3>
                <p className="text-muted-foreground">
                  We optimize your online presence to rank at the top of search results and local pack in your target markets.
                </p>
              </div>
              <div className="bg-card rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-3">Build Brand Trust</h3>
                <p className="text-muted-foreground">
                  A strong digital presence builds trust with your audience. We help you establish authority and credibility in your market.
                </p>
              </div>
              <div className="bg-card rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-3">Target High-Intent Customers</h3>
                <p className="text-muted-foreground">
                  Our strategies reach customers who are actively looking for your products or services right now.
                </p>
              </div>
              <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
                <h3 className="text-2xl font-bold mb-3">Cost-Effective Growth</h3>
                <p className="text-muted-foreground">
                  Focus your marketing budget on the right audience to maximize ROI and reduce wasted spend on irrelevant traffic.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Client Success Stories */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              How We Help <span className="text-accent">Businesses Grow</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                <div className="text-4xl font-bold text-accent mb-3">+250%</div>
                <p className="font-semibold mb-2">Average Traffic Increase</p>
                <p className="text-sm text-muted-foreground">
                  Businesses we work with see significant increases in website traffic through SEO and paid advertising.
                </p>
              </div>
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                <div className="text-4xl font-bold text-accent mb-3">+180%</div>
                <p className="font-semibold mb-2">Lead Generation Boost</p>
                <p className="text-sm text-muted-foreground">
                  Our clients see significant increases in qualified leads through strategic targeting and optimization.
                </p>
              </div>
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                <div className="text-4xl font-bold text-accent mb-3">3.5x</div>
                <p className="font-semibold mb-2">Average ROI</p>
                <p className="text-sm text-muted-foreground">
                  Most clients see a 3.5x return on their digital marketing investment within 6-12 months.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Grow Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Schedule a free consultation with our digital marketing experts to discuss how we can help your business thrive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
              >
                Book a Free Consultation
              </Link>
              <Link
                href="/audit"
                className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all"
              >
                Get Free Marketing Audit
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
