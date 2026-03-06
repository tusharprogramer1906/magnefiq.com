import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { ServicesOverview } from '@/components/services-overview'
import { Footer } from '@/components/footer'
import { getLocalBusinessSchema, getServiceSchema } from '@/lib/schema'

export default function Home() {
  const localBusinessSchema = getLocalBusinessSchema()
  const serviceSchemas = [
    getServiceSchema('Digital Marketing', 'SEO & Local SEO', 'Expert SEO and Local SEO services for businesses competing in global search markets. Rank higher on Google and dominate search results.'),
    getServiceSchema('Digital Marketing', 'Social Media Marketing', 'Build a strong brand presence on Instagram, Facebook, and LinkedIn with strategic content and targeted ad campaigns for businesses worldwide.'),
    getServiceSchema('Digital Marketing', 'Google Ads / PPC', 'Maximize ROI with expert Google Ads and PPC management services for growth-focused businesses. Drive qualified leads and conversions.'),
    getServiceSchema('Web Development', 'Website Design & Development', 'Professional website design and development services for businesses across industries. Modern, fast, and SEO-optimized websites.'),
  ]

  return (
    <div className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {serviceSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Header />
      <main>
        <Hero />
        <ServicesOverview />
        
        {/* Why Choose Magnefiq Section */}
        <section className="py-20 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Why Choose <span className="text-accent">Magnefiq</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We don't just create marketing campaigns; we build lasting partnerships with results-driven strategies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Data-Driven Strategies</h3>
                  <p className="text-muted-foreground">
                    We don't follow templates. Every strategy is customized based on your industry, audience, and goals with deep analytics.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Search & Local SEO Experts</h3>
                  <p className="text-muted-foreground">
                    Specialized in helping businesses dominate search results and local pack rankings in their target markets.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Transparent Reporting</h3>
                  <p className="text-muted-foreground">
                    Weekly insights and clear communication. You'll always know exactly how your campaigns are performing and where your budget goes.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <svg className="h-6 w-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Scalable Solutions</h3>
                  <p className="text-muted-foreground">
                    From startups to established businesses, we scale strategies that grow with your company. No long-term lock-ins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Reach Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Serving Businesses <span className="text-accent">Worldwide</span>
            </h2>
            <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
              We partner with growth-focused businesses across industries and geographies. From startups to established brands, we deliver results that scale.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                'E-Commerce',
                'SaaS',
                'Professional Services',
                'Healthcare',
                'Real Estate',
                'Consulting',
                'Manufacturing',
                'Retail',
                'B2B',
                'Service-Based'
              ].map((industry) => (
                <div key={industry} className="p-4 bg-card rounded-lg border border-border hover:border-accent/30 transition-colors">
                  <p className="font-medium text-sm">{industry}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="/locations/south-delhi" className="inline-block px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all hover:border-accent">
                Our Presence & Team
              </a>
              <a href="/blog/best-digital-marketing-agency-south-delhi-2026" className="text-accent hover:underline font-medium">
                Read our 2026 agency guide →
              </a>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-gradient-to-br from-accent/10 via-background to-background border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Want predictable growth from digital marketing?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how we can help your business attract more customers and scale sustainably.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/audit" className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105">
                Book a Free Strategy Call
              </a>
              <a href="/contact" className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all hover:border-accent">
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
