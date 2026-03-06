import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { CheckCircle, Users, Heart, MessageSquare } from 'lucide-react'
import type { Metadata } from 'next'
import { getServiceSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Social Media Marketing Agency | Magnefiq – Global Digital Marketing',
  description: 'Build your brand on Instagram, Facebook & LinkedIn with our social media marketing services. Strategy, content creation, and targeted ad campaigns for businesses worldwide.',
  keywords: ['social media marketing', 'Instagram marketing', 'Facebook ads', 'social media agency'],
  alternates: {
    canonical: './',
  },
}

export default function SocialMediaServices() {
  const serviceSchema = getServiceSchema(
    'Social Media Marketing',
    'Social Media Marketing',
    'Build a strong brand presence on Instagram, Facebook, and LinkedIn with strategic content and targeted ad campaigns for businesses worldwide. Instagram marketing and management, Facebook and LinkedIn strategy, content creation, influencer partnerships, targeted ad campaigns, and community management.'
  )

  const services = [
    'Instagram marketing & management',
    'Facebook & LinkedIn strategy',
    'Content creation & design',
    'Influencer partnerships',
    'Targeted ad campaigns',
    'Community management & engagement',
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
              <Link href="/services/social-media" className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/20">
                + SOCIAL MEDIA MARKETING
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Social Media <span className="text-accent">Marketing</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Build a powerful brand presence and connect with your audience on Instagram, Facebook, LinkedIn, and other platforms. We create engaging content and run targeted campaigns that drive real results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/audit"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105 text-center"
              >
                Get a Free Social Audit
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all text-center"
              >
                Book a Strategy Call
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
                  What We <span className="text-accent">Deliver</span>
                </h2>
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <span className="text-lg">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Users className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Audience Growth</h3>
                  <p className="text-muted-foreground text-sm">
                    Build a loyal community of engaged followers who trust your brand.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Heart className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Engagement</h3>
                  <p className="text-muted-foreground text-sm">
                    Create compelling content that sparks conversations and builds loyalty.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <MessageSquare className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Brand Voice</h3>
                  <p className="text-muted-foreground text-sm">
                    Develop an authentic voice that resonates with your target audience.
                  </p>
                </div>
                <div className="bg-accent/10 rounded-2xl p-8 border border-accent/20">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-accent text-lg font-bold">📈</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Conversions</h3>
                  <p className="text-muted-foreground text-sm">
                    Drive measurable results and turn followers into customers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platforms Section */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Platforms We <span className="text-accent">Manage</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Instagram', description: 'Visual storytelling and community building' },
                { name: 'Facebook', description: 'Audience targeting and lead generation' },
                { name: 'LinkedIn', description: 'B2B marketing and thought leadership' },
                { name: 'TikTok', description: 'Viral content and youth audience engagement' },
              ].map((platform) => (
                <div key={platform.name} className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <h3 className="text-2xl font-bold mb-3">{platform.name}</h3>
                  <p className="text-muted-foreground">{platform.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Content Strategy Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Our Content <span className="text-accent">Strategy</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: '01. Planning', description: 'Strategic content calendar aligned with your business goals and audience insights.' },
                { title: '02. Creation', description: 'High-quality visuals, videos, and copy that capture attention and spark engagement.' },
                { title: '03. Publishing', description: 'Optimal timing and posting strategy to maximize reach and engagement.' },
              ].map((item, index) => (
                <div key={index} className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <div className="text-accent font-bold text-lg mb-3">{item.title}</div>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Turn Followers into Customers
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's build a social media strategy that drives real business results for your brand.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Start Your Social Strategy
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
