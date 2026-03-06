import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Calendar, User, CheckCircle } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Complete Local SEO Checklist for South Delhi Businesses',
  description: 'Step-by-step local SEO checklist to optimize your Google Maps presence and dominate local search results in South Delhi.',
  alternates: {
    canonical: './',
  },
}

export default function BlogPost() {
  const checklist = [
    { title: 'Claim Your Google Business Profile', description: 'Verify ownership and complete all profile information' },
    { title: 'Add Accurate NAP Information', description: 'Ensure Name, Address, Phone are consistent everywhere' },
    { title: 'Create Detailed Service Area Targeting', description: 'Specify all neighborhoods in South Delhi you serve' },
    { title: 'Collect Customer Reviews', description: 'Aim for 4.5+ star rating with authentic reviews' },
    { title: 'Optimize Google Business Posts', description: 'Post regular updates, offers, and events' },
    { title: 'Add Local Keywords to Website', description: 'Include South Delhi neighborhoods in titles and content' },
    { title: 'Build Local Citations', description: 'Get listed on local business directories' },
    { title: 'Create Location-Specific Landing Pages', description: 'One page per major neighborhood if applicable' },
    { title: 'Get Local Backlinks', description: 'Link from South Delhi business directories and websites' },
    { title: 'Mobile Optimization', description: 'Ensure fast load times and mobile-friendly design' },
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
                SEO
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Complete Local SEO Checklist for South Delhi Businesses
            </h1>
            <div className="flex flex-col sm:flex-row gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>December 28, 2025</span>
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
                If you're a South Delhi business trying to get found locally, local SEO is your secret weapon. This comprehensive checklist will help you dominate Google Maps and local search results in your area.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-6">The Complete Local SEO Checklist</h2>

              <div className="space-y-4 mb-8">
                {checklist.map((item, index) => (
                  <div key={index} className="flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-accent/30 transition-colors">
                    <div className="flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-accent mt-1" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold mt-8 mb-4">Why These Matter</h2>

              <h3 className="text-2xl font-semibold mt-6 mb-3">Google Business Profile Optimization</h3>
              <p>
                Your Google Business Profile is the foundation of local SEO. Many South Delhi businesses ignore this critical asset, losing potential customers who search "best [service] near me."
              </p>

              <h3 className="text-2xl font-semibold mt-6 mb-3">NAP Consistency Across Web</h3>
              <p>
                Search engines verify your business information across the web. If your name, address, or phone number varies across websites, it confuses search engines and hurts your rankings.
              </p>

              <h3 className="text-2xl font-semibold mt-6 mb-3">Reviews & Social Proof</h3>
              <p>
                Customers trust reviews. Businesses with high ratings rank better locally and get more clicks. Aim to collect 2-3 reviews per month from happy customers.
              </p>

              <h3 className="text-2xl font-semibold mt-6 mb-3">Local Keywords Matter</h3>
              <p>
                Include neighborhood names like "Saket," "Greater Kailash," "Hauz Khas," or "South Extension" in your website content. This signals to Google that you serve specific areas.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-4">Quick Wins You Can Implement Today</h2>
              <ul className="list-none space-y-3 my-6">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">1.</span>
                  <span>Claim and optimize your Google Business Profile in the next hour</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">2.</span>
                  <span>Add your service area with specific South Delhi neighborhoods</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">3.</span>
                  <span>Request 10 reviews from your best customers this week</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">4.</span>
                  <span>Update your website with location-specific keywords</span>
                </li>
              </ul>

              <h2 className="text-3xl font-bold mt-8 mb-4">Measure Your Results</h2>
              <p>
                Track these metrics to see if your local SEO efforts are working:
              </p>
              <ul className="list-disc list-inside space-y-2 my-6">
                <li>Google Business Profile views and actions</li>
                <li>Local search rankings for key terms</li>
                <li>Phone calls from local searches</li>
                <li>Foot traffic to your location</li>
                <li>Online reviews and ratings</li>
              </ul>

              <p className="bg-accent/10 border-l-4 border-accent p-4 rounded my-6">
                <strong>Reality Check:</strong> Local SEO takes 3-6 months to show significant results. Be patient and consistent with optimization.
              </p>
            </div>

            {/* CTA Section */}
            <div className="mt-16 p-8 bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl border border-accent/20">
              <h3 className="text-2xl font-bold mb-4">Need Help with Your Local SEO?</h3>
              <p className="text-muted-foreground mb-6">
                Our local SEO experts know South Delhi inside out. Let us audit your current local presence and show you quick wins.
              </p>
              <Link
                href="/services/seo"
                className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Learn More About Local SEO
              </Link>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  )
}
