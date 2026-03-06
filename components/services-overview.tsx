import Link from 'next/link'
import { BarChart3, Users, Code, PenTool, Zap, TrendingUp } from 'lucide-react'

const services = [
  {
    icon: TrendingUp,
    title: 'SEO & Local SEO',
    description: 'Improve your Google rankings, attract high-quality traffic, and capture leads from your target audience.',
    href: '/services/seo',
    accent: true,
  },
  {
    icon: Users,
    title: 'Social Media Marketing',
    description: 'Build a strong brand presence with strategic content and targeted ad campaigns on Instagram, Facebook & LinkedIn.',
    href: '/services/social-media',
  },
  {
    icon: BarChart3,
    title: 'Google Ads & PPC',
    description: 'ROI-driven paid advertising campaigns that deliver measurable results with transparent reporting.',
    href: '/services/google-ads',
  },
  {
    icon: Code,
    title: 'Website Design & Development',
    description: 'SEO-optimized, mobile-first, conversion-focused websites that generate leads and sales for your business.',
    href: '/services/web-design',
  },
  {
    icon: PenTool,
    title: 'Branding & Content Creation',
    description: 'Stand out with a unique brand identity and compelling content that resonates with your audience.',
    href: '/services/branding-content',
  },
  {
    icon: Zap,
    title: 'Marketing Automation',
    description: 'Automate your marketing workflows and stay connected with customers through email and WhatsApp automation.',
    href: '/services/marketing-automation',
  },
]

export function ServicesOverview() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4 border border-accent/20">
            + SERVICES
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            We provide digital services <span className="text-accent">for you</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From magnetic branding to powerful digital marketing, we offer comprehensive solutions that help your business attract, engage, and convert your ideal customers.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Link key={index} href={service.href}>
                <div className={`h-full p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer border ${
                  service.accent
                    ? 'bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30 hover:border-accent/60'
                    : 'bg-card border-border hover:border-accent/30'
                }`}>
                  <div className={`inline-block p-3 rounded-lg mb-4 ${
                    service.accent ? 'bg-accent/20' : 'bg-accent/10'
                  }`}>
                    <Icon className={`w-6 h-6 ${service.accent ? 'text-accent' : 'text-accent'}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <span className="inline-flex items-center gap-2 text-accent font-semibold group">
                    Learn More
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Custom Solutions CTA */}
        <div className="bg-gradient-to-r from-card via-card to-card border border-border rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">Need Something Custom?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Don't see exactly what you're looking for? We love creating custom solutions tailored to your unique business needs. Let's discuss your project.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all hover:scale-105"
          >
            Let's Discuss Your Project
          </Link>
        </div>
      </div>
    </section>
  )
}
