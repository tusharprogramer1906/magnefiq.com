import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { CheckCircle, Zap, BarChart3, Users } from 'lucide-react'
import type { Metadata } from 'next'
import { getServiceSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Marketing Automation Agency in South Delhi | Lead Generation | Magnefiq',
  description: 'Automate your marketing with email automation, lead nurturing, WhatsApp campaigns, and workflow automation to scale your South Delhi business.',
  keywords: ['marketing automation', 'email automation', 'lead nurturing', 'automation agency'],
  alternates: {
    canonical: './',
  },
}

export default function MarketingAutomationServices() {
  const serviceSchema = getServiceSchema(
    'Marketing Automation',
    'Marketing Automation',
    'Automate your marketing with email automation, lead nurturing, WhatsApp campaigns, and workflow automation to scale your South Delhi business. Email marketing automation, WhatsApp Business automation, lead scoring, customer journey mapping, workflow automation, and CRM integration.'
  )

  const services = [
    'Email marketing automation & sequences',
    'WhatsApp Business automation',
    'Lead scoring & qualification',
    'Customer journey mapping',
    'Workflow automation & triggers',
    'CRM integration & management',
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
              <Link href="/services/marketing-automation" className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/20">
                + MARKETING AUTOMATION
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Marketing Automation for <span className="text-accent">South Delhi</span> Businesses
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Stop managing everything manually. Automate your customer communications, nurture leads 24/7, and scale your business with intelligent workflows that convert.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/audit"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105 text-center"
              >
                Get a Free Automation Audit
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all text-center"
              >
                Schedule Strategy Call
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
                  What We <span className="text-accent">Automate</span>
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
                  <Zap className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Speed</h3>
                  <p className="text-muted-foreground text-sm">
                    Respond to customer actions instantly with automated triggers and workflows.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Users className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Personalization</h3>
                  <p className="text-muted-foreground text-sm">
                    Deliver personalized experiences to each customer based on their behavior.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <BarChart3 className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Efficiency</h3>
                  <p className="text-muted-foreground text-sm">
                    Save hours daily by automating repetitive tasks and manual follow-ups.
                  </p>
                </div>
                <div className="bg-accent/10 rounded-2xl p-8 border border-accent/20">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-accent text-lg font-bold">📈</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Growth</h3>
                  <p className="text-muted-foreground text-sm">
                    Scale your business without proportionally scaling your team size.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Automation Channels */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Automation <span className="text-accent">Channels</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Email Automation', description: 'Automated email sequences for nurturing, onboarding, and re-engagement' },
                { name: 'WhatsApp Marketing', description: 'Instant messages, order updates, and promotional campaigns via WhatsApp' },
                { name: 'SMS Automation', description: 'Time-sensitive alerts, confirmations, and marketing messages via SMS' },
                { name: 'Lead Nurturing', description: 'Automated sequences that guide prospects through the sales funnel' },
                { name: 'Customer Journey', description: 'Map and automate the entire customer experience from first touch to loyalty' },
                { name: 'CRM Workflows', description: 'Automated tasks, reminders, and follow-ups based on customer actions' },
              ].map((channel) => (
                <div key={channel.name} className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <h3 className="text-2xl font-bold mb-3">{channel.name}</h3>
                  <p className="text-muted-foreground">{channel.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Real-World <span className="text-accent">Use Cases</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'E-commerce Automation', description: 'Cart abandonment emails, order confirmations, and post-purchase upsells to drive repeat revenue.' },
                { title: 'Lead Generation Funnels', description: 'Automated sequences that qualify, nurture, and convert leads while your team focuses on sales.' },
                { title: 'Customer Retention', description: 'Personalized birthday offers, loyalty rewards, and win-back campaigns to increase lifetime value.' },
              ].map((useCase, index) => (
                <div key={index} className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Automate Your Marketing?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's build automation workflows that nurture leads, delight customers, and drive revenue growth for your South Delhi business.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Start Your Automation Strategy
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
