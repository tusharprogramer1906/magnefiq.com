import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Magnefiq | Global Digital Marketing Agency',
  description: 'Get in touch with Magnefiq for digital marketing services. Phone, email, or contact form. We respond within 24 hours.',
  alternates: {
    canonical: './',
  },
}

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-background via-background to-card/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Get in <span className="text-accent">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Let's discuss your digital marketing goals and create a strategy to help your business grow. We'll get back to you within 24 hours.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Email</h3>
                    <a href="mailto:magnefiq.co@gmail.com" className="text-muted-foreground hover:text-accent transition-colors">
                      magnefiq.co@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Phone</h3>
                    <div className="flex flex-col gap-1">
                      <a href="tel:+918527350322" className="text-muted-foreground hover:text-accent transition-colors">
                        +91-8527350322
                      </a>
                      <a href="tel:+15622289910" className="text-muted-foreground hover:text-accent transition-colors">
                        +1 (562) 228-9910
                      </a>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Address</h3>
                    <p className="text-muted-foreground">
                      Chattarpur, New Delhi<br />
                      India, 110030
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">Business Hours</h3>
                    <p className="text-muted-foreground">
                      Monday - Friday: 9am - 6pm<br />
                      Saturday: 10am - 4pm<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="bg-card rounded-lg p-6 border border-border mt-8">
                  <h3 className="font-bold mb-4">Quick Services</h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a href="/services/seo" className="text-muted-foreground hover:text-accent transition-colors">
                        → SEO Services
                      </a>
                    </li>
                    <li>
                      <a href="/services/google-ads" className="text-muted-foreground hover:text-accent transition-colors">
                        → Google Ads Management
                      </a>
                    </li>
                    <li>
                      <a href="/services/social-media" className="text-muted-foreground hover:text-accent transition-colors">
                        → Social Media Marketing
                      </a>
                    </li>
                    <li>
                      <a href="/services/web-design" className="text-muted-foreground hover:text-accent transition-colors">
                        → Website Design
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-2xl p-8 border border-border">
                  <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-card border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">
              Frequently Asked <span className="text-accent">Questions</span>
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: 'How long does it take to see results?',
                  a: 'SEO typically takes 3-6 months to show results, while Google Ads deliver immediate results. We recommend a combined approach for best long-term growth.',
                },
                {
                  q: 'What is your minimum contract period?',
                  a: 'We offer flexible contracts without long-term lock-ins. Most clients start with month-to-month agreements and adjust based on results.',
                },
                {
                  q: 'Do you provide monthly reports?',
                  a: 'Yes! We provide detailed monthly reports with transparent metrics on traffic, leads, conversions, and ROI for all campaigns.',
                },
                {
                  q: 'Can you guarantee top rankings?',
                  a: 'No one can guarantee rankings, but we use proven white-hat SEO strategies that consistently deliver top results for our clients.',
                },
                {
                  q: 'How much does digital marketing cost?',
                  a: 'Costs vary based on services, scope, and competition. We offer packages starting at affordable rates with flexible pricing options.',
                },
                {
                  q: 'Do you work with small businesses?',
                  a: 'Absolutely! We specialize in helping startups and small businesses worldwide establish their online presence and grow.',
                },
              ].map((item, index) => (
                <details key={index} className="bg-background rounded-lg p-6 border border-border hover:border-accent/30 transition-colors group">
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

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Grow Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's start with a free consultation to discuss your goals and create a customized digital marketing strategy.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
