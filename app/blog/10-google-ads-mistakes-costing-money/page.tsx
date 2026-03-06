import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Calendar, User, AlertCircle } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '10 Google Ads Mistakes Costing You Money | Magnefiq',
  description: 'Discover the most expensive Google Ads mistakes businesses make and learn how to fix them to improve your ROI.',
  alternates: {
    canonical: './',
  },
}

const mistakes = [
  {
    title: 'Poor Keyword Targeting',
    explanation: 'Bidding on broad or irrelevant keywords sends clicks from people who will never convert. You pay for traffic that doesn\'t turn into leads or sales.',
    fix: 'Use exact and phrase match keywords, build a solid negative keyword list, and focus on terms that reflect real purchase intent.',
  },
  {
    title: 'No Conversion Tracking',
    explanation: 'Without conversion tracking, you can\'t see which ads, keywords, or campaigns actually drive leads and revenue. You\'re optimizing in the dark.',
    fix: 'Set up Google Analytics 4 and link it to Google Ads. Define conversions (form submits, calls, purchases) and import them so you can optimize toward what matters.',
  },
  {
    title: 'Bad Landing Pages',
    explanation: 'Sending traffic to your homepage or a generic page weakens relevance, hurts Quality Score, and increases cost per conversion. Visitors bounce instead of taking action.',
    fix: 'Create dedicated landing pages that match your ad message and offer. Use clear headlines, one primary CTA, and minimal distractions.',
  },
  {
    title: 'Ignoring Ad Quality Score',
    explanation: 'Low Quality Scores mean higher cost per click and fewer ad impressions. Google rewards relevant, well-structured campaigns and penalizes the rest.',
    fix: 'Improve relevance between keywords, ad copy, and landing pages. Tighten ad groups, test better headlines and descriptions, and enhance landing page experience.',
  },
  {
    title: 'Not Using Ad Extensions',
    explanation: 'Extensions (sitelinks, callouts, call, location) increase visibility and give users more reasons to click. Skipping them leaves real estate and credibility on the table.',
    fix: 'Add sitelinks, callouts, call, and location extensions. Use structured snippets and price extensions where they fit. Keep them relevant and up to date.',
  },
  {
    title: "Bidding on Competitors' Brand Names",
    explanation: 'Competitor terms are often expensive and attract users who are already loyal to another brand. Cost per acquisition tends to be high and ROI low.',
    fix: 'Focus on generic and commercial-intent keywords. Protect your own brand with a separate campaign, but avoid aggressive competitor bidding unless you have a clear strategy.',
  },
  {
    title: 'Weak Audience Targeting',
    explanation: 'Showing ads to everyone wastes budget on users who aren\'t in the market for your product or service. Reach without relevance burns cash.',
    fix: 'Use detailed demographics, in-market and affinity audiences, and remarketing. Layer audiences on search campaigns and use them to refine targeting.',
  },
  {
    title: 'No A/B Testing',
    explanation: 'Running the same ads and landing pages indefinitely leads to ad fatigue and missed gains. You never learn what actually converts better.',
    fix: 'Continuously test ad copy, headlines, and CTAs. Use experiments for larger changes. Let tests run until statistically significant, then scale winners.',
  },
  {
    title: 'Ignoring Device Performance',
    explanation: 'Mobile, desktop, and tablet often perform very differently. One-size-false-all bidding and landing pages can overspend on underperforming devices.',
    fix: 'Review performance by device in Google Ads. Adjust bids by device where appropriate and ensure landing pages are fully optimized for mobile.',
  },
  {
    title: 'Setting & Forgetting Campaigns',
    explanation: 'Google Ads performance drifts over time. Keywords saturate, competitors change, and seasonal patterns shift. Unmonitored campaigns bleed budget.',
    fix: 'Review search terms, conversion data, and spend at least weekly. Pause poor performers, scale what works, and keep refining targeting and creative.',
  },
]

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
                Google Ads
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              10 Google Ads Mistakes Costing You Money
            </h1>
            <div className="flex flex-col sm:flex-row gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>December 20, 2024</span>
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
                Google Ads can drive serious growth, but it's easy to waste money when campaigns aren't set up or managed correctly. Many businesses pour budget into clicks that never convert, or miss obvious fixes that would improve ROI. Here are the 10 most expensive mistakes we see, and how to fix them.
              </p>

              <h2 className="text-3xl font-bold mt-8 mb-6">10 Google Ads Mistakes Costing You Money</h2>

              <div className="space-y-6 mb-8">
                {mistakes.map((mistake, index) => (
                  <div key={index} className="bg-card rounded-lg p-6 border border-border hover:border-accent/30 transition-colors">
                    <div className="flex gap-3 mb-3">
                      <AlertCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <h3 className="text-xl font-semibold">{mistake.title}</h3>
                    </div>
                    <p className="text-muted-foreground mb-3">{mistake.explanation}</p>
                    <p className="text-accent">
                      <strong>The fix:</strong> {mistake.fix}
                    </p>
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold mt-8 mb-4">How to Audit Your Current Campaigns</h2>
              <p className="text-muted-foreground mb-4">
                If you're already running Google Ads, use this checklist to find quick wins:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-6">
                <li>Check Quality Scores: anything below 7 needs attention</li>
                <li>Review search terms: are you bidding on relevant, intent-rich keywords?</li>
                <li>Verify conversion tracking is firing correctly for leads and sales</li>
                <li>Compare landing page message to ad copy: they should align</li>
                <li>Review device performance and adjust bids if one device underperforms</li>
                <li>Audit ad extensions: are sitelinks, callouts, and call all in use?</li>
              </ul>

              <h2 className="text-3xl font-bold mt-8 mb-4">The Path to Google Ads Success</h2>
              <p className="text-muted-foreground mb-4">
                Winning campaigns share a few traits: clear goals, solid tracking, and a commitment to testing and optimization. Focus on:
              </p>
              <ol className="list-decimal list-inside text-muted-foreground space-y-2 mb-6">
                <li>Defining conversions and making sure every important action is tracked</li>
                <li>Monitoring performance regularly and pausing or scaling based on data</li>
                <li>A/B testing ads and landing pages to improve CTR and conversion rate</li>
                <li>Reviewing ROI by campaign and keyword, not just overall spend</li>
                <li>Iterating based on results instead of assumptions</li>
              </ol>

              <p className="bg-accent/10 border-l-4 border-accent p-4 rounded my-6">
                <strong>Pro tip:</strong> Aim for a positive return on ad spend. If you're not seeing a clear ROI, something in targeting, creative, or tracking usually needs to change.
              </p>
            </div>

            {/* CTA Section */}
            <div className="mt-16 p-8 bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl border border-accent/20">
              <h3 className="text-2xl font-bold mb-4">Start Fixing Your Campaigns Today</h3>
              <p className="text-muted-foreground mb-6">
                Not sure where you're losing money? Get a free Google Ads audit. We'll pinpoint the biggest issues and show you exactly how to fix them.
              </p>
              <Link
                href="/audit"
                className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Get Free Google Ads Audit
              </Link>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </div>
  )
}
