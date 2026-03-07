import Link from 'next/link'
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold">⚡</span>
              </div>
              <span className="font-bold text-lg">Magnefiq</span>
            </div>
            <p className="text-muted-foreground text-sm">Be Seen. Be Chosen.</p>
            <div className="flex gap-4 mt-4">
              <a href="https://www.instagram.com/magnefiq.co/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors" aria-label="Follow us on Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors" aria-label="Follow us on LinkedIn">
                <Linkedin size={20} />
              </a>
             
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services/seo" className="text-muted-foreground hover:text-accent transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-muted-foreground hover:text-accent transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-accent transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/seo" className="text-muted-foreground hover:text-accent transition-colors">
                  SEO & Local SEO
                </Link>
              </li>
              <li>
                <Link href="/services/social-media" className="text-muted-foreground hover:text-accent transition-colors">
                  Social Media
                </Link>
              </li>
              <li>
                <Link href="/services/google-ads" className="text-muted-foreground hover:text-accent transition-colors">
                  Google Ads
                </Link>
              </li>
              <li>
                <Link href="/services/web-design" className="text-muted-foreground hover:text-accent transition-colors">
                  Web Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-accent" />
                <a href="mailto:magnefiq.co@gmail.com" className="text-muted-foreground hover:text-accent transition-colors">
                  magnefiq.co@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-accent" />
                <div className="flex flex-col gap-0.5">
                  <a href="tel:+918527350322" className="text-muted-foreground hover:text-accent transition-colors">
                    +91-8527350322
                  </a>
                  <a href="tel:+15622289910" className="text-muted-foreground hover:text-accent transition-colors">
                    +1 (562) 228-9910
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-accent mt-1" />
                <span className="text-muted-foreground">Chattarpur, New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-primary/5 rounded-lg p-6 mb-8 text-center border border-border">
          <h3 className="text-lg font-semibold mb-2">Let's Talk</h3>
          <p className="text-muted-foreground mb-4">Ready to make your brand magnetic? Let's create something extraordinary together.</p>
          <Link
            href="/contact"
            className="inline-block px-6 py-2 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/30 transition-all hover:scale-105"
          >
            Get In Touch
          </Link>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2026 Magnefiq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
