import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Calendar, User } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cost of Digital Marketing Services in Delhi (2026 Guide)',
  description: 'Complete pricing guide for digital marketing services in Delhi. Learn what to expect for SEO, Google Ads, social media, and web development.',
  alternates: {
    canonical: './',
  },
}

export default function BlogPost() {
  const pricingData = [
    {
      service: 'SEO Services',
      monthlyRange: '₹10,000 - ₹50,000+',
      description: 'Depending on competition level and business size'
    },
    {
      service: 'Google Ads Management',
      monthlyRange: '₹15,000 - ₹60,000',
      description: 'Plus ad spend (typically 8-15% of budget)'
    },
    {
      service: 'Social Media Marketing',
      monthlyRange: '₹8,000 - ₹40,000',
      description: 'Content creation, posting, and engagement'
    },
    {
      service: 'Website Design',
      monthlyRange: '₹40,000 - ₹3,00,000',
      description: 'One-time project based on complexity'
    },
    {
      service: 'Content Creation',
      monthlyRange: '₹5,000 - ₹25,000',
      description: 'Blog posts, landing pages, and copywriting'
    },
    {
      service: 'Full-Service Agency',
      monthlyRange: '₹50,000 - ₹5,00,000+',
      description: 'Comprehensive digital marketing solution'
    },
  ]

  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        {/* Article Header */}
        <section className="pt-32 pb-8 bg-gradient-to-b from-background via-background to-card/30">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <Link href="/blog" className="text-accent hover:text-accent/80 transition-colors">
                ← Back to Blog
              </Link>
            </div>
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold border border-accent/20">
                Pricing
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Cost of Digital Marketing Services in Delhi (2026 Guide)
            </h1>
            <div className="flex flex-col sm:flex-row gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>January 10, 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>By Magnefiq Team</span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16">
          <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground mb-8">
                One of the most common questions businesses ask is: "How much does digital marketing cost?" The answer isn't simple, as pricing varies based on service type, complexity, and agency expertise. Here's a comprehensive breakdown of digital marketing pricing in Delhi for 2026.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">Pricing Breakdown by Service</h2>

              <div className="bg-card rounded-lg p-6 mb-8 border border-border">
                {pricingData.map((item, index) => (
                  <div key={index} className={`mb-6 ${index !== pricingData.length - 1 ? 'pb-6 border-b border-border' : ''}`}>
                    <h3 className="text-xl font-semibold text-accent mb-2">{item.service}</h3>
                    <p className="font-semibold text-lg mb-1">{item.monthlyRange}</p>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold mt-8 mb-4">Key Factors That Affect Pricing</h2>

              <h3 className="text-2xl font-semibold mt-6 mb-3">1. Industry Competition</h3>
              <p>
                Highly competitive industries (real estate, finance, e-commerce) require more aggressive optimization and cost more. Less competitive niches are naturally cheaper to rank in.
              </p>

              <h3 className="text-2xl font-semibold mt-6 mb-3">2. Current Website Health</h3>
              <p>
                If your website needs fixes or rebuilds, costs increase. Starting fresh is sometimes more affordable than fixing poor foundational work.
              </p>

              <h3 className="text-2xl font-semibold mt-6 mb-3">3. Geographic Focus</h3>
              <p>
                Local SEO (South Delhi businesses) is cheaper than national or international SEO. If you target multiple cities or countries, expect higher costs.
              </p>

              <h3 className="text-2xl font-semibold mt-6 mb-3">4. Agency Reputation & Experience</h3>
              <p>
                Top-tier agencies with proven track records charge premium rates. Newer or less experienced agencies may offer lower pricing but potentially lower quality results.
              </p>

              <h3 className="text-2xl font-semibold mt-6 mb-3">5. Scope of Work</h3>
              <p>
                Managing one channel (e.g., Google Ads only) is cheaper than comprehensive multi-channel marketing campaigns.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">Is Your Investment Worth It?</h2>
              <p>
                Rather than focusing on the lowest cost, consider the ROI. A ₹30,000/month investment should generate significantly more in sales. The question isn't "How cheap can I get it?" but "What's the expected return?"
              </p>

              <p className="bg-accent/10 border-l-4 border-accent p-4 rounded my-6">
                <strong>Pro Tip:</strong> Ask agencies for guaranteed results or performance-based pricing. Many agencies in Delhi offer flexible pricing models to align costs with your results.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">Average Cost to Get Started</h2>
              <p>
                For a typical small-to-medium South Delhi business looking to get serious about digital marketing, budget at least ₹50,000-₹1,50,000 per month for a comprehensive approach (SEO + Social Media + Google Ads).
              </p>
              <p>
                This investment can easily generate 2-5x return within 6-12 months if executed correctly.
              </p>
            </div>

            {/* CTA Section */}
            <div className="mt-16 p-8 bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl border border-accent/20">
              <h3 className="text-2xl font-bold mb-4">Ready to Invest in Your Digital Marketing?</h3>
              <p className="text-muted-foreground mb-6">
                Get a customized quote and pricing plan tailored to your business goals. Our transparent pricing means no hidden costs.
              </p>
              <Link
                href="/audit"
                className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Free Audit & Quote
              </Link>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  )
}
