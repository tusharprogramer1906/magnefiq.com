import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Calendar, User } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How to Choose the Right Digital Marketing Agency in South Delhi',
  description: '7 key factors to consider when selecting a digital marketing agency for your South Delhi business. Find the perfect agency fit.',
  alternates: {
    canonical: './',
  },
}

export default function BlogPost() {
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
                Agency Selection
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              How to Choose the Right Digital Marketing Agency in South Delhi
            </h1>
            <div className="flex flex-col sm:flex-row gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>January 15, 2026</span>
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
              <p className="text-lg text-muted-foreground mb-6">
                Choosing the right digital marketing agency can be one of the most important decisions for your business. With so many agencies offering similar services, how do you know which one is right for you? Here are 7 key factors to consider.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">1. Proven Track Record & Case Studies</h2>
              <p>
                Ask for case studies and portfolio examples. A reputable agency should have documented results showing how they've helped similar businesses achieve their goals. Look for specific metrics like traffic growth, lead generation, and revenue increase.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">2. Local Expertise in South Delhi</h2>
              <p>
                Choose an agency that understands the South Delhi market. They should know the local competition, customer behavior, and Google Local ranking factors specific to your area. Local expertise translates to better results.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">3. Transparent Communication & Reporting</h2>
              <p>
                You should understand what the agency is doing and see measurable results. Look for agencies that provide regular reports, are responsive to your questions, and explain their strategies in clear terms you can understand.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">4. Services Alignment with Your Goals</h2>
              <p>
                Does the agency offer the specific services you need? Whether it's SEO, Google Ads, social media, or content creation, ensure they have expertise in the areas that matter most for your business objectives.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">5. Team Experience & Certifications</h2>
              <p>
                Ask about the team that will work on your account. Look for relevant certifications like Google Partner status, HubSpot certification, or specific industry expertise. Experienced team members make a significant difference.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">6. Pricing Model & Transparency</h2>
              <p>
                Understand the pricing structure upfront. Some agencies charge monthly retainers, others charge per project. Make sure there are no hidden fees and that the pricing aligns with your budget and expected ROI.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">7. Long-term Partnership Mindset</h2>
              <p>
                The best agencies view clients as long-term partners, not one-time projects. They should be invested in your growth, provide strategic recommendations, and evolve their approach as your business needs change.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">The Bottom Line</h2>
              <p>
                Choosing a digital marketing agency is about finding a partner who understands your business, delivers transparent results, and shares your vision for growth. Take your time, ask the right questions, and don't hesitate to request references and case studies.
              </p>

              <p className="text-lg text-accent font-semibold mt-8">
                Ready to partner with a results-driven agency? <Link href="/contact" className="underline hover:opacity-80">Get in touch with Magnefiq today.</Link>
              </p>
            </div>

            {/* CTA Section */}
            <div className="mt-16 p-8 bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl border border-accent/20">
              <h3 className="text-2xl font-bold mb-4">Need Help Choosing an Agency?</h3>
              <p className="text-muted-foreground mb-6">
                At Magnefiq, we combine proven expertise with local South Delhi knowledge. Get a free consultation to see if we're the right fit for your business.
              </p>
              <Link
                href="/audit"
                className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Free Audit
              </Link>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  )
}
