import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { CheckCircle, Code, Smartphone, Zap } from 'lucide-react'
import type { Metadata } from 'next'
import { getServiceSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Website Design & Development | Magnefiq – Global Digital Marketing',
  description: 'Custom website design and development services. SEO-optimized, mobile-first, conversion-focused websites that generate leads and sales for businesses worldwide.',
  keywords: ['website design', 'web development', 'web design agency', 'custom website'],
  alternates: {
    canonical: './',
  },
}

export default function WebDesignServices() {
  const serviceSchema = getServiceSchema(
    'Website Design & Development',
    'Website Design & Development',
    'Professional website design and development services for businesses across industries. Modern, fast, and SEO-optimized websites with mobile-first responsive design, fast loading speeds, e-commerce capabilities, CMS integration, and conversion-focused layouts.'
  )

  const features = [
    'Custom website design & development',
    'Mobile-first responsive design',
    'SEO-optimized site structure',
    'Fast loading speeds & performance',
    'E-commerce capabilities',
    'CMS integration & easy maintenance',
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
              <Link href="/services/web-design" className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/20">
                + WEB DESIGN & DEVELOPMENT
              </Link>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Website Design & <span className="text-accent">Development</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Your website is your digital storefront. We design and build SEO-optimized, mobile-first, conversion-focused websites that not only look professional but also generate leads and sales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/audit"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105 text-center"
              >
                Get a Free Website Audit
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all text-center"
              >
                Book a Discovery Call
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
                  What We <span className="text-accent">Build</span>
                </h2>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                      <span className="text-lg">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Code className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Custom Code</h3>
                  <p className="text-muted-foreground text-sm">
                    Built from scratch for your unique needs, not template-based bloat.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Smartphone className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Mobile Optimized</h3>
                  <p className="text-muted-foreground text-sm">
                    Perfect on phones, tablets, and desktops with responsive design.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <Zap className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
                  <p className="text-muted-foreground text-sm">
                    Optimized for speed and Core Web Vitals to rank well on Google.
                  </p>
                </div>
                <div className="bg-accent/10 rounded-2xl p-8 border border-accent/20">
                  <div className="w-10 h-10 bg-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-accent text-lg font-bold">💰</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Lead Magnet</h3>
                  <p className="text-muted-foreground text-sm">
                    Designed to convert visitors into customers with clear CTAs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Types of Websites */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Types of Websites We <span className="text-accent">Create</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Business Sites', description: 'Professional websites for service-based businesses and consultants' },
                { name: 'E-Commerce', description: 'Online stores with product catalogs and secure checkout' },
                { name: 'Blogs & Portals', description: 'Content-driven sites optimized for SEO and engagement' },
                { name: 'Corporate Sites', description: 'Enterprise solutions for medium to large organizations' },
              ].map((type) => (
                <div key={type.name} className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <h3 className="text-xl font-bold mb-3">{type.name}</h3>
                  <p className="text-muted-foreground text-sm">{type.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Development Process */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Our Development <span className="text-accent">Process</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { step: '01', title: 'Discovery', description: 'Understand your business goals, target audience, and competition.' },
                { step: '02', title: 'Design', description: 'Create stunning wireframes and mockups for your approval.' },
                { step: '03', title: 'Development', description: 'Build a fast, secure, SEO-optimized website with clean code.' },
                { step: '04', title: 'Testing', description: 'Rigorous testing across devices and browsers for quality assurance.' },
                { step: '05', title: 'Launch & Support', description: 'Deploy your site and provide ongoing maintenance and updates.' },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="text-4xl font-bold text-accent/20 mb-3">{item.step}</div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Modern Technology <span className="text-accent">Stack</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
              {[
                'Next.js',
                'React',
                'TypeScript',
                'Tailwind CSS',
                'PostgreSQL',
                'Vercel',
                'Stripe',
                'Email Marketing',
              ].map((tech) => (
                <div key={tech} className="p-4 bg-background rounded-lg border border-border hover:border-accent/30 transition-colors">
                  <p className="font-semibold">{tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready for a Website That Works?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss your website needs and create a solution that drives real business results.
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
