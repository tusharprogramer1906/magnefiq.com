import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Target, Lightbulb, Award } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Magnefiq | Global Digital Marketing Agency',
  description: 'Learn about Magnefiq, a results-driven digital marketing agency helping businesses worldwide grow through SEO, social media, paid ads, and web development.',
  alternates: {
    canonical: './',
  },
}

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-background via-background to-card/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Who We <span className="text-accent">Are</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Magnefiq is a results-driven digital marketing agency helping businesses worldwide establish a strong online presence and achieve sustainable growth. We partner with growth-focused businesses across industries and geographies.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  Our <span className="text-accent">Story</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-4">
                  Magnefiq was founded with a simple vision: to empower businesses to become visible, trusted, and chosen in their markets. We started because we saw businesses struggling with digital marketing, working with agencies that didn't deliver results.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  Today, we partner with startups, small businesses, and growing enterprises to help them build magnetic brands that attract the right customers. Every strategy we create is data-driven, transparent, and focused on measurable results.
                </p>
                <p className="text-lg text-muted-foreground">
                  Our team brings years of experience in SEO, paid advertising, social media, and web development. We're not just service providers—we're partners in your success.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-2xl p-8 border border-border text-center hover:border-accent/30 transition-colors">
                  <div className="text-4xl font-bold text-accent mb-2">15+</div>
                  <p className="text-muted-foreground">Projects Completed</p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border text-center hover:border-accent/30 transition-colors">
                  <div className="text-4xl font-bold text-accent mb-2">98%</div>
                  <p className="text-muted-foreground">Client Satisfaction</p>
                </div>
                <div className="bg-card rounded-2xl p-8 border border-border text-center hover:border-accent/30 transition-colors">
                  <div className="text-4xl font-bold text-accent mb-2">4+</div>
                  <p className="text-muted-foreground">Years Combined Exp.</p>
                </div>
                <div className="bg-accent/10 rounded-2xl p-8 border border-accent/20 text-center">
                  <div className="text-4xl font-bold text-accent mb-2">5★</div>
                  <p className="text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision, Mission, Values */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Our Vision, Mission & <span className="text-accent">Values</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                <Target className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To empower startups, small businesses, and enterprises with customized digital strategies that maximize visibility, engagement, and return on investment.
                </p>
              </div>
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                <Lightbulb className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To deliver transparent, data-driven digital marketing solutions that drive measurable business growth and create lasting partnerships with our clients.
                </p>
              </div>
              <div className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                <Award className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                <p className="text-muted-foreground">
                  Clear communication, honest reporting, innovation, and client success. We believe in transparency, continuous learning, and building long-term partnerships.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-16">
              Why Choose <span className="text-accent">Magnefiq</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Global Expertise', description: 'Deep understanding of diverse markets and business needs across industries.' },
                { title: 'Personalized Approach', description: 'Customized strategies, not template-based solutions for every client.' },
                { title: 'Transparent Reporting', description: 'Weekly updates and detailed reports so you always know how campaigns perform.' },
                { title: 'Results-Focused', description: 'Every strategy is tied to measurable business outcomes and ROI.' },
                { title: 'Scalable Solutions', description: 'Strategies that grow with your business from startup to enterprise.' },
                { title: '24/7 Support', description: 'Always available to answer questions and address concerns quickly.' },
              ].map((item, index) => (
                <div key={index} className="bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Meet Our <span className="text-accent">Team</span>
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
              Our team consists of experienced digital marketing professionals, SEO experts, developers, and content creators passionate about helping businesses succeed online.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-center">
              {[
                { name: 'SEO Specialists', exp: 'Certified professionals with 5+ years of SEO expertise' },
                { name: 'PPC Experts', exp: 'Google Ads certified specialists managing 7-figure budgets' },
                { name: 'Web Developers', exp: 'Full-stack developers building fast, SEO-optimized sites' },
                { name: 'Content Creators', exp: 'Skilled writers and designers creating engaging content' },
                { name: 'Social Media Managers', exp: 'Creative professionals building brands on social platforms' },
                { name: 'Strategy Consultants', exp: 'Business analysts helping align marketing with goals' },
              ].map((member, index) => (
                <div key={index} className="bg-background rounded-2xl p-8 border border-border hover:border-accent/30 transition-colors">
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.exp}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Let's Work Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're excited to learn about your business and help you achieve your digital marketing goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
              >
                Get in Touch
              </Link>
              <Link
                href="/audit"
                className="px-8 py-3 bg-card border border-accent/30 text-foreground rounded-full font-semibold hover:bg-card/80 transition-all"
              >
                Book Free Audit
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
