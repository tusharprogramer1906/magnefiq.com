import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { TrendingUp, Users, DollarSign } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio | Magnefiq Digital Marketing Work',
  description: 'See our latest digital marketing projects and case studies. Results from South Delhi businesses we\'ve helped grow.',
  alternates: {
    canonical: './',
  },
}

const projects = [
  {
    id: 1,
    title: 'AMARA HOTELS – Local SEO Growth',
    category: 'Local SEO & Google Business Optimization',
    description: 'Increased hotel visibility, calls, and walk-ins in South Delhi through Google Business optimization and local keyword dominance.',
    metrics: [
      { label: 'Search Appearances', value: '+25,588' },
      { label: 'Direction Requests', value: '+5,529' },
      { label: 'Calls From Google', value: '859' },
    ],
    featured: true,
  },
  {
    id: 2,
    title: 'BLU TURKEY CAFÉ – Footfall Growth',
    category: 'Local SEO + Instagram Content',
    description: 'Boosted café discovery and daily footfall using Google Maps visibility and high-performing Instagram Reels.',
    metrics: [
      { label: 'Profile Views', value: '+1,524%' },
      { label: 'Direction Requests', value: '+400' },
      { label: 'Growth Timeline', value: '30 Days' },
    ],
    featured: true,
  },
  {
    id: 3,
    title: 'POSHAK – Retail Brand Discovery',
    category: 'Local SEO & Brand Searches',
    description: 'Strengthened local brand recall and increased mobile-first discovery for a fashion retail store.',
    metrics: [
      { label: 'Profile Views', value: '+659%' },
      { label: 'Search Growth', value: '+1,834%' },
      { label: 'In-store Visits', value: 'Consistent' },
    ],
    featured: false,
  },
  {
    id: 4,
    title: 'C4 PHOTOGRAPHERS & PRINTERS',
    category: 'Local SEO + Reputation Growth',
    description: 'Turned Google visibility into daily walk-ins with review optimization, Maps ranking, and content-led discovery.',
    metrics: [
      { label: 'Search Visibility', value: '+297%' },
      { label: 'Calls Growth', value: '+206%' },
      { label: 'Rating & Reviews', value: '4.9⭐ 160+' },
    ],
    featured: false,
  },
  {
    id: 5,
    title: 'MULTI-BRAND LOCAL SEO IMPACT',
    category: 'Google Business Profile Growth',
    description: 'Delivered measurable business outcomes across hospitality, cafés, retail, and service businesses.',
    metrics: [
      { label: 'Search Visibility', value: '300%–1,800%' },
      { label: 'Calls & Directions', value: '200%–500%' },
      { label: 'Local Rankings', value: 'Top 3 Maps' },
    ],
  },
]

const testimonials = [
  {
    name: 'Business Owner',
    company: 'Amara Hotels, Greater Kailash',
    quote: 'Magnefiq helped us turn Google into a major source of bookings. We saw 300%+ growth in calls and direction requests within a few months.',
    rating: 5,
  },
  {
    name: 'Founder',
    company: 'Blu Turkey Café',
    quote: 'Our Google visibility grew by 1,000%+, and Instagram content started driving real footfall. We began receiving consistent calls and walk-ins through Maps and Search.',
    rating: 5,
  },
  {
    name: 'Marketing Head',
    company: 'C4 Photographers & Printers',
    quote: 'We achieved 200–400% growth in customer actions with higher Google rankings. The strategy was data-driven, transparent, and brought regular walk-ins.',
    rating: 5,
  },
]

export default function PortfolioPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-background via-background to-card/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Our Digital Marketing <span className="text-accent">Portfolio</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              See how we've helped South Delhi businesses grow through SEO, Google Ads, social media, and web development.
            </p>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Featured <span className="text-accent">Projects</span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {projects.filter(p => p.featured).map((project) => (
                <div key={project.id} className="bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all hover:shadow-lg">
                  <div className="h-48 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                    <TrendingUp className="w-20 h-20 text-accent/30" />
                  </div>
                  <div className="p-8">
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/20">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-6">{project.description}</p>
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                      {project.metrics.map((metric, index) => (
                        <div key={index}>
                          <div className="text-lg font-bold text-accent">{metric.value}</div>
                          <p className="text-xs text-muted-foreground">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* All Projects */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              All <span className="text-accent">Projects</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project.id} className="bg-background rounded-xl p-6 border border-border hover:border-accent/30 transition-colors">
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/20 mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                    {project.metrics.map((metric, index) => (
                      <div key={index}>
                        <div className="font-bold text-accent text-sm">{metric.value}</div>
                        <p className="text-xs text-muted-foreground">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-background border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Our <span className="text-accent">Impact</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-card rounded-lg p-8 border border-border text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20 mx-auto mb-4">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div className="text-4xl font-bold text-accent mb-2">15+</div>
                <p className="text-muted-foreground font-semibold mb-2">Local Businesses Scaled</p>
                <p className="text-muted-foreground text-sm">Across hospitality, cafés, retail, fashion, and service-based brands in South Delhi.</p>
              </div>
              <div className="bg-card rounded-lg p-8 border border-border text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20 mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <div className="text-4xl font-bold text-accent mb-2">300% – 1,800%</div>
                <p className="text-muted-foreground font-semibold mb-2">Search Visibility Growth</p>
                <p className="text-muted-foreground text-sm">Measured through Google Business Profile views, search appearances, and Maps discovery across multiple clients.</p>
              </div>
              <div className="bg-card rounded-lg p-8 border border-border text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20 mx-auto mb-4">
                  <DollarSign className="w-6 h-6 text-accent" />
                </div>
                <div className="text-4xl font-bold text-accent mb-2">2,000+</div>
                <p className="text-muted-foreground font-semibold mb-2">Calls & Direction Requests Generated</p>
                <p className="text-muted-foreground text-sm">Direct high-intent actions from Google Search & Maps (calls, directions, bookings).</p>
              </div>
              <div className="bg-accent/10 rounded-lg p-8 border border-accent/20 text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/30 mx-auto mb-4">
                  <span className="text-2xl">⭐</span>
                </div>
                <div className="text-4xl font-bold text-accent mb-2">98%</div>
                <p className="text-muted-foreground font-semibold mb-2">Client Satisfaction Rate</p>
                <p className="text-muted-foreground text-sm">Long-term collaborations, repeat work, strong reviews (4.9–5.0⭐) and consistent results.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Client <span className="text-accent">Testimonials</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-background rounded-xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-accent">★</span>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-accent">{testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Be Our Next <span className="text-accent">Success Story</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how we can help your South Delhi business achieve similar (or better!) results.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Start Your Project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
