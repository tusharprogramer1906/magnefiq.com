import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { CheckCircle, Target, BarChart3, MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import { getServiceSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'SEO & Local SEO Services | Magnefiq – Global Digital Marketing',
  description: 'Get top Google rankings with expert SEO & local SEO services for businesses competing in global search markets. On-page optimization, link building, Google Business Profile.',
  keywords: ['SEO services', 'local SEO', 'Google Business Profile', 'search engine optimization'],
  alternates: {
    canonical: './',
  },
}

export default function SEOServices() {
  const serviceSchema = getServiceSchema(
    'SEO & Local SEO',
    'SEO & Local SEO',
    'Expert SEO and Local SEO services for businesses competing in global search markets. Rank higher on Google and dominate search results. Comprehensive on-page optimization, technical SEO audits, local SEO, Google Business Profile management, keyword research, competitor analysis, and link building.'
  )

  const features = [
    'On-page SEO optimization',
    'Technical SEO audits',
    'Local SEO & Google Business Profile',
    'Keyword research & competitor analysis',
    'Link building & citations',
    'Monthly performance reports',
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
              <Link href="/services/seo" className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/20">
                + SEO SERVICES
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              SEO & Local SEO <span className="text-accent">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Get your website ranking higher on Google with our comprehensive SEO services. We help businesses competing in global search markets attract qualified traffic through strategic search engine optimization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/audit"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105 text-center"
              >
                Get a Free SEO Audit
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all text-center"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  What We <span className="text-accent">Offer</span>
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
                  <BarChart3 className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Ranking Growth</h3>
                  <p className="text-muted-foreground text-sm">
                    Watch your website climb Google search results with our proven SEO strategies.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Target className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Targeted Traffic</h3>
                  <p className="text-muted-foreground text-sm">
                    Attract customers actively searching for your products or services.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <MapPin className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Local Domination</h3>
                  <p className="text-muted-foreground text-sm">
                    Rank at the top of local search results and Google Maps in your target markets.
                  </p>
                </div>
                <div className="bg-accent/10 rounded-2xl p-8 border border-accent/20">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-accent text-lg font-bold">📊</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Detailed Reports</h3>
                  <p className="text-muted-foreground text-sm">
                    Monthly insights on your SEO performance with transparent metrics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Our <span className="text-accent">SEO Process</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'SEO Audit', description: 'Comprehensive analysis of your current SEO performance and competitor landscape.' },
                { step: '02', title: 'Strategy', description: 'Develop a customized SEO roadmap based on your industry, competition, and goals.' },
                { step: '03', title: 'Implementation', description: 'Execute on-page, technical, and off-page SEO improvements.' },
                { step: '04', title: 'Monitoring', description: 'Track progress with monthly reports and continuous optimization.' },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="text-6xl font-bold text-accent/20 mb-4">{item.step}</div>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-12 right-0 transform translate-x-1/2 text-accent text-2xl">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Industries We <span className="text-accent">Serve</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                'E-Commerce',
                'Consulting',
                'Healthcare',
                'Real Estate',
                'Restaurants',
                'Professional Services',
                'SaaS',
                'Manufacturing',
              ].map((industry) => (
                <div key={industry} className="p-6 bg-card rounded-lg border border-border hover:border-accent/30 transition-colors text-center">
                  <p className="font-semibold">{industry}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Dominate Search?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how we can help your business rank higher and attract more customers through SEO. <Link href="/blog/best-digital-marketing-agency-south-delhi-2026" className="text-accent hover:underline">Compare agencies with our 2026 guide</Link>.
            </p>
            <Link
              href="/audit"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Start Your Free SEO Audit
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
