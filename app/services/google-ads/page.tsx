import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { CheckCircle, TrendingUp, DollarSign, BarChart3 } from 'lucide-react'
import type { Metadata } from 'next'
import { getServiceSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Google Ads & PPC Management | Magnefiq – Global Digital Marketing',
  description: 'Expert Google Ads management for search, display, and shopping ads. ROI-driven campaigns with transparent reporting for businesses worldwide.',
  keywords: ['Google Ads', 'PPC', 'Google Ads agency', 'search ads'],
  alternates: {
    canonical: './',
  },
}

export default function GoogleAdsServices() {
  const serviceSchema = getServiceSchema(
    'Google Ads / PPC',
    'Google Ads / PPC',
    'Maximize ROI with expert Google Ads and PPC management services for growth-focused businesses. Drive qualified leads and conversions through Google Search Ads, Display Network campaigns, remarketing, Google Shopping ads, conversion tracking, and continuous optimization.'
  )

  const features = [
    'Google Search Ads (keywords & bidding)',
    'Google Display Network campaigns',
    'Remarketing & retargeting campaigns',
    'Google Shopping ads for e-commerce',
    'Conversion tracking & optimization',
    'Monthly performance analysis & reporting',
  ]

  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-background via-background to-card/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <Link href="/services/google-ads" className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/20">
                + GOOGLE ADS & PPC
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Google Ads & <span className="text-accent">PPC Management</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get immediate visibility and drive qualified leads with ROI-focused Google Ads campaigns. We manage every aspect from strategy to optimization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/audit"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105 text-center"
              >
                Get Your Google Ads Audit
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all text-center"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  What We <span className="text-accent">Manage</span>
                </h2>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <span className="text-lg">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <TrendingUp className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Instant Results</h3>
                  <p className="text-muted-foreground text-sm">
                    Get your ads live and start driving traffic immediately while we optimize for conversions.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <DollarSign className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Better ROAS</h3>
                  <p className="text-muted-foreground text-sm">
                    Optimize every ad spend to maximize return on investment and reduce wasteful spending.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <BarChart3 className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Qualified Leads</h3>
                  <p className="text-muted-foreground text-sm">
                    Reach customers actively searching for your products or services with intent-based targeting.
                  </p>
                </div>
                <div className="bg-accent/10 rounded-2xl p-8 border border-accent/20">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-accent text-lg font-bold">📊</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Transparency</h3>
                  <p className="text-muted-foreground text-sm">
                    Weekly reports showing impressions, clicks, conversions, and cost per acquisition.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Campaign Types Section */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Types of Campaigns We <span className="text-accent">Run</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Search Ads', description: 'Capture high-intent customers searching for your services' },
                { name: 'Display Ads', description: 'Build brand awareness with visual ads across the web' },
                { name: 'Shopping Ads', description: 'Showcase your products with images and prices' },
                { name: 'Remarketing', description: 'Re-engage visitors who left your website' },
              ].map((campaign) => (
                <div key={campaign.name} className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <h3 className="text-xl font-bold mb-3">{campaign.name}</h3>
                  <p className="text-muted-foreground text-sm">{campaign.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Our Google Ads <span className="text-accent">Process</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Analysis', description: 'Understand your business, competitors, and ideal customer.' },
                { step: '02', title: 'Strategy', description: 'Create a customized Google Ads strategy with keyword & budget planning.' },
                { step: '03', title: 'Setup & Launch', description: 'Build campaigns, set bids, and launch your ads to reach customers.' },
                { step: '04', title: 'Optimization', description: 'Monitor performance and continuously improve for better ROI.' },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="text-6xl font-bold text-accent/20 mb-4">{item.step}</div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ROI Guarantee Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-card rounded-2xl p-8 sm:p-12 border border-border">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Focused on Your <span className="text-accent">ROI</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We don't just run ads—we optimize every campaign to ensure you're getting the best possible return on your investment. Our goal is to make every rupee count.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">Transparent Reporting</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">24/7</div>
                  <p className="text-sm text-muted-foreground">Campaign Monitoring</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">Weekly</div>
                  <p className="text-sm text-muted-foreground">Performance Updates</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Drive More Sales?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's analyze your current Google Ads performance and create a strategy to maximize your ROI. <Link href="/blog/best-digital-marketing-agency-south-delhi-2026" className="text-accent hover:underline">See our 2026 agency guide</Link>.
            </p>
            <Link
              href="/audit"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Get Your Free Google Ads Audit
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
