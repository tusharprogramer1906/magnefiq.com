import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { CheckCircle, Palette, Sparkles, Target } from 'lucide-react'
import type { Metadata } from 'next'
import { getServiceSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Branding & Content Creation Agency in South Delhi | Magnefiq',
  description: 'Build a distinctive brand identity with logo design, brand strategy, content creation, and design services for South Delhi businesses.',
  keywords: ['branding agency', 'content creation', 'logo design', 'brand strategy'],
  alternates: {
    canonical: './',
  },
}

export default function BrandingContentServices() {
  const serviceSchema = getServiceSchema(
    'Branding & Content Creation',
    'Branding & Content Creation',
    'Build a distinctive brand identity with logo design, brand strategy, content creation, and design services for South Delhi businesses. Logo design and brand identity, brand strategy and positioning, marketing collateral design, content strategy, visual content creation, and copywriting.'
  )

  const services = [
    'Logo design & brand identity',
    'Brand strategy & positioning',
    'Website design & development',
    'Marketing collateral design',
    'Content strategy & planning',
    'Visual content creation',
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
              <Link href="/services/branding-content" className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/20">
                + BRANDING & CONTENT
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Branding & Content Creation in <span className="text-accent">South Delhi</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Stand out from competition with a memorable brand identity and compelling content. From logo design to content strategy, we create the visual and written assets that tell your story.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/audit"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105 text-center"
              >
                Get a Free Brand Audit
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all text-center"
              >
                Discuss Your Project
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
                  What We <span className="text-accent">Create</span>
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
                  <Palette className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Visual Identity</h3>
                  <p className="text-muted-foreground text-sm">
                    Consistent, memorable branding across all platforms that reflects your company values.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Sparkles className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Creativity</h3>
                  <p className="text-muted-foreground text-sm">
                    Original, creative designs that capture attention and differentiate your brand.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Target className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Strategy</h3>
                  <p className="text-muted-foreground text-sm">
                    Data-driven approach ensuring your brand connects with your ideal customers.
                  </p>
                </div>
                <div className="bg-accent/10 rounded-2xl p-8 border border-accent/20">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-accent text-lg font-bold">✨</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Results</h3>
                  <p className="text-muted-foreground text-sm">
                    Branding that drives recognition, trust, and customer loyalty.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Branding Services Detailed */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Complete Branding <span className="text-accent">Solutions</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { 
                  name: 'Logo & Identity', 
                  description: 'Custom logo design, color palettes, typography, and brand guidelines.',
                  items: ['Logo Design', 'Brand Guidelines', 'Color Palette', 'Typography Selection']
                },
                { 
                  name: 'Web Design', 
                  description: 'Beautiful, functional websites that convert visitors into customers.',
                  items: ['Website Design', 'Responsive Layout', 'UX Optimization', 'Performance Optimization']
                },
                { 
                  name: 'Content Creation', 
                  description: 'Engaging visual and written content that tells your story effectively.',
                  items: ['Blog Posts', 'Social Media Content', 'Email Campaigns', 'Video Scripts']
                },
                { 
                  name: 'Marketing Materials', 
                  description: 'Professional design for brochures, business cards, and promotional items.',
                  items: ['Brochures', 'Business Cards', 'Flyers', 'Email Templates']
                },
                { 
                  name: 'Brand Strategy', 
                  description: 'Strategic positioning that differentiates your brand in the market.',
                  items: ['Market Research', 'Competitor Analysis', 'Positioning Strategy', 'Brand Messaging']
                },
                { 
                  name: 'Content Strategy', 
                  description: 'A comprehensive plan for creating and distributing valuable content.',
                  items: ['Content Calendar', 'Audience Research', 'Channel Strategy', 'Performance Metrics']
                },
              ].map((service) => (
                <div key={service.name} className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <h3 className="text-xl font-bold mb-3">{service.name}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.items.map((item) => (
                      <li key={item} className="text-sm flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Our Creative <span className="text-accent">Process</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Discovery', description: 'Understand your business, goals, and target audience.' },
                { step: '02', title: 'Strategy', description: 'Develop brand positioning and creative direction.' },
                { step: '03', title: 'Design', description: 'Create custom designs aligned with your brand vision.' },
                { step: '04', title: 'Delivery', description: 'Launch and ongoing support for your brand assets.' },
              ].map((item, index) => (
                <div key={index} className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <div className="text-accent font-bold text-4xl mb-3">{item.step}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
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
              Ready to Build Your Brand?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's create a distinctive brand identity that helps your South Delhi business stand out and succeed.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Start Your Branding Project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
