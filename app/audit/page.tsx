import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AuditForm } from '@/components/audit-form'
import { CheckCircle, Zap, TrendingUp } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free Digital Marketing Audit | Magnefiq',
  description: 'Get a free website and digital marketing audit from Magnefiq. Discover your SEO opportunities, competitor gaps, and growth potential.',
  alternates: {
    canonical: './',
  },
}

export default function AuditPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-background via-background to-card/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Get Your Free Digital Marketing <span className="text-accent">Audit</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Discover where your digital marketing stands, what's working, what's not, and exactly how to grow your South Delhi business online.
            </p>
            <div className="flex justify-center gap-8 text-lg font-semibold">
              <div className="flex items-center gap-2 text-accent">
                <CheckCircle size={24} />
                No Credit Card Required
              </div>
              <div className="flex items-center gap-2 text-accent">
                <Zap size={24} />
                100% Free
              </div>
            </div>
          </div>
        </section>

        {/* What You'll Get */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              What's Included in Your <span className="text-accent">Free Audit</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: '🔍',
                  title: 'Website SEO Analysis',
                  description: 'Complete audit of your current SEO performance including technical issues, keyword rankings, and on-page optimization opportunities.',
                },
                {
                  icon: '📊',
                  title: 'Competitor Analysis',
                  description: 'See what your competitors are doing right (and wrong). Identify gaps in their strategy and opportunities for your business.',
                },
                {
                  icon: '💰',
                  title: 'Google Ads Review',
                  description: 'If you\'re running ads, we\'ll analyze your campaigns for inefficiencies and show you how to improve ROAS.',
                },
                {
                  icon: '📱',
                  title: 'Social Media Assessment',
                  description: 'Review of your social media presence, engagement rates, and recommendations for growth.',
                },
                {
                  icon: '🎯',
                  title: 'Local SEO Check',
                  description: 'Evaluation of your Google Business Profile, local citations, and local search visibility in South Delhi.',
                },
                {
                  icon: '📈',
                  title: 'Growth Roadmap',
                  description: 'Customized recommendations and a strategic roadmap showing exactly how to grow your business online.',
                },
              ].map((item, index) => (
                <div key={index} className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              How the Audit <span className="text-accent">Works</span>
            </h2>
            <div className="space-y-6">
              {[
                {
                  step: '1',
                  title: 'Submit Your Information',
                  description: 'Fill out our form below with details about your business, current marketing efforts, and goals.',
                },
                {
                  step: '2',
                  title: 'We Analyze Your Business',
                  description: 'Our team conducts a deep analysis of your website, competitors, SEO, and marketing performance over 3-5 business days.',
                },
                {
                  step: '3',
                  title: 'Get Your Report',
                  description: 'Receive a detailed, customized audit report with specific findings and actionable recommendations.',
                },
                {
                  step: '4',
                  title: 'Strategy Call (Optional)',
                  description: 'Schedule a free 30-minute call to discuss your audit findings and answer any questions.',
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent text-accent-foreground font-bold text-xl">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-grow pt-2">
                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Audit Form */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Benefits */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Why Get Your Audit?</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Identify Opportunities</p>
                      <p className="text-sm text-muted-foreground">Discover untapped growth potential in your market.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Understand Competition</p>
                      <p className="text-sm text-muted-foreground">See what your competitors are doing right.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Get a Roadmap</p>
                      <p className="text-sm text-muted-foreground">Clear action plan for digital growth.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Make Better Decisions</p>
                      <p className="text-sm text-muted-foreground">Data-driven insights to guide your strategy.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-2xl p-8 border border-border">
                  <h3 className="text-2xl font-bold mb-2">Request Your Free Audit</h3>
                  <p className="text-muted-foreground mb-6">
                    Fill out the form below and we'll start your comprehensive digital marketing audit.
                  </p>
                  <AuditForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              What Our Clients <span className="text-accent">Discovered</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-background rounded-lg p-6 border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-2">300% – 1,800%</div>
                <p className="font-semibold mb-2">Search Visibility Growth</p>
                <p className="text-sm text-muted-foreground">
                  Clients saw massive growth in Google Business Profile views, search appearances, and Maps discovery within 3–6 months of Local SEO optimization.
                </p>
              </div>
              <div className="bg-background rounded-lg p-6 border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-2">200% – 500%</div>
                <p className="font-semibold mb-2">Calls & Direction Requests</p>
                <p className="text-sm text-muted-foreground">
                  High-intent customer actions increased consistently, including phone calls, navigation requests, and walk-ins directly from Google Search & Maps.
                </p>
              </div>
              <div className="bg-background rounded-lg p-6 border border-border text-center">
                <div className="text-4xl font-bold text-accent mb-2">Top 3</div>
                <p className="font-semibold mb-2">Google Maps Rankings</p>
                <p className="text-sm text-muted-foreground">
                  Businesses achieved dominant visibility in their local areas, appearing in Top 3 Google Maps results for high-intent local searches.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              Audit <span className="text-accent">FAQ</span>
            </h2>
            <div className="space-y-4">
              {[
                { q: 'Is the audit really free?', a: 'Yes! Our audit is completely free with no hidden charges or credit card required.' },
                { q: 'How long does the audit take?', a: 'You\'ll receive your audit within 3-5 business days after submitting your information.' },
                { q: 'Do I have to buy anything?', a: 'No. The audit is free and comes with no obligation to work with us.' },
                { q: 'Can you audit my competitors?', a: 'Yes! We can analyze your top 3 competitors and show you how to compete.' },
                { q: 'What format will I receive the audit in?', a: 'You\'ll receive a detailed PDF report and we can schedule a call to discuss findings.' },
              ].map((item, index) => (
                <details key={index} className="bg-card rounded-lg p-6 border border-border hover:border-accent/30 transition-colors group">
                  <summary className="cursor-pointer font-bold flex items-center justify-between">
                    {item.q}
                    <span className="text-accent group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-muted-foreground mt-4">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
