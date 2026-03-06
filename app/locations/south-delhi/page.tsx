import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Digital Marketing Agency in South Delhi | Magnefiq - Local Growth Experts',
  description: 'Magnefiq serves Greater Kailash, Saket, South Extension, Hauz Khas, Lajpat Nagar and all South Delhi areas with expert digital marketing services.',
  keywords: ['digital marketing South Delhi', 'SEO South Delhi', 'digital marketing agency South Delhi'],
  alternates: {
    canonical: './',
  },
}

const locations = [
  {
    name: 'Greater Kailash (GK)',
    description: 'Serving the premium residential and commercial hub of South Delhi with customized digital marketing solutions for local businesses, consultants, and enterprises.',
  },
  {
    name: 'Saket',
    description: 'Help Saket-based businesses establish a strong online presence through SEO, social media marketing, and targeted advertising campaigns.',
  },
  {
    name: 'South Extension',
    description: 'Partner with South Extension businesses to enhance visibility, attract premium customers, and drive sustainable growth through digital channels.',
  },
  {
    name: 'Hauz Khas',
    description: 'Support Hauz Khas startups, cafes, and businesses with modern digital marketing strategies that build brand authority and customer loyalty.',
  },
  {
    name: 'Lajpat Nagar',
    description: 'Empower Lajpat Nagar businesses with results-driven marketing solutions designed for retail, services, and e-commerce.',
  },
  {
    name: 'Chattarpur',
    description: 'Drive growth for Chattarpur-based businesses with comprehensive digital marketing services including SEO, PPC, and website development.',
  },
  {
    name: 'Neb Sarai',
    description: 'Help Neb Sarai businesses grow their customer base through targeted digital marketing and local SEO optimization.',
  },
  {
    name: 'Kalkaji',
    description: 'Support Kalkaji businesses with strategic digital marketing to increase visibility and attract local customers.',
  },
  {
    name: 'Green Park',
    description: 'Help Green Park businesses establish authority and attract customers through comprehensive digital marketing strategies.',
  },
  {
    name: 'Friends Colony',
    description: 'Empower Friends Colony businesses with modern digital marketing solutions tailored to local market needs.',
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
              Digital Marketing Agency in <span className="text-accent">South Delhi</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Magnefiq serves businesses across Greater Kailash, Saket, South Extension, Hauz Khas, Lajpat Nagar, and all surrounding South Delhi areas with expert digital marketing solutions.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Schedule a Local Consultation
            </Link>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-4">
              Serving All <span className="text-accent">South Delhi</span>
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
              Whether you're in Greater Kailash, Saket, or any other South Delhi neighborhood, Magnefiq is your trusted digital marketing partner for local growth.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locations.map((location) => (
                <div key={location.name} className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <div className="flex items-start gap-3 mb-3">
                    <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <h3 className="text-2xl font-bold">{location.name}</h3>
                  </div>
                  <p className="text-muted-foreground">{location.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Services We Offer <span className="text-accent">Locally</span>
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

        {/* Why Local Marketing Matters */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Why Local Marketing <span className="text-accent">Matters</span>
            </h2>
            <div className="space-y-6">
              <div className="bg-card rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-3">Dominate Local Search Results</h3>
                <p className="text-muted-foreground">
                  South Delhi customers are searching for local businesses daily. We optimize your online presence to rank at the top of those search results and Google Maps.
                </p>
              </div>
              <div className="bg-card rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-3">Build Community Trust</h3>
                <p className="text-muted-foreground">
                  A strong local presence builds trust with your neighborhood customers. We help you establish authority and credibility in the South Delhi market.
                </p>
              </div>
              <div className="bg-card rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold mb-3">Target High-Intent Customers</h3>
                <p className="text-muted-foreground">
                  Local marketing reaches customers in your area who are actively looking for your products or services right now.
                </p>
              </div>
              <div className="bg-accent/10 rounded-lg p-8 border border-accent/20">
                <h3 className="text-2xl font-bold mb-3">Cost-Effective Growth</h3>
                <p className="text-muted-foreground">
                  Focus your marketing budget on the right audience in South Delhi to maximize ROI and reduce wasted spend on irrelevant traffic.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Client Success Stories */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              How We Help South <span className="text-accent">Delhi Businesses</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                <div className="text-4xl font-bold text-accent mb-3">+250%</div>
                <p className="font-semibold mb-2">Average Traffic Increase</p>
                <p className="text-sm text-muted-foreground">
                  South Delhi businesses we work with see significant increases in website traffic through SEO and paid advertising.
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
              Ready to Grow Your South Delhi Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Schedule a free consultation with our digital marketing experts to discuss how we can help your business thrive in the South Delhi market.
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
