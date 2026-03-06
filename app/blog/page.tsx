import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { Calendar, User, ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Digital Marketing Blog | SEO, Google Ads & Social Media Tips | Magnefiq',
  description: 'Read expert insights on digital marketing, SEO, Google Ads, social media marketing, and business growth strategies for South Delhi businesses.',
  keywords: ['digital marketing blog', 'SEO blog', 'Google Ads tips', 'social media marketing'],
  alternates: {
    canonical: './',
  },
}

const blogPosts = [
  {
    id: 1,
    title: 'How to Choose the Right Digital Marketing Agency in South Delhi',
    excerpt: 'Choosing the right digital marketing agency can be overwhelming. Here are 7 key factors to consider when selecting an agency for your South Delhi business.',
    category: 'Agency Selection',
    author: 'Magnefiq Team',
    date: 'December 20, 2025',
    slug: 'choose-digital-marketing-agency-south-delhi',
    featured: true,
  },
  {
    id: 2,
    title: 'Cost of Digital Marketing Services in Delhi (2026 Guide)',
    excerpt: 'What should you expect to pay for digital marketing services in Delhi? Here\'s a comprehensive guide to pricing for SEO, PPC, social media, and web development.',
    category: 'Pricing',
    author: 'Magnefiq Team',
    date: 'December 28, 2025',
    slug: 'cost-digital-marketing-services-delhi-2025',
    featured: true,
  },
  {
    id: 3,
    title: 'SEO vs Google Ads: Which is Better for Your Business?',
    excerpt: 'Confused about whether to invest in SEO or Google Ads? Learn the differences, benefits, and when to use each strategy for maximum ROI.',
    category: 'Strategy',
    author: 'Magnefiq Team',
    date: 'January 5, 2026',
    slug: 'seo-vs-google-ads-which-strategy-better',
    featured: true,
  },
  {
    id: 4,
    title: 'Complete Local SEO Checklist for South Delhi Businesses',
    excerpt: 'A step-by-step checklist to optimize your local SEO and dominate Google Maps and local search results in South Delhi.',
    category: 'SEO',
    author: 'Magnefiq Team',
    date: 'January 10, 2026',
    slug: 'local-seo-checklist-south-delhi-businesses',
  },
  {
    id: 5,
    title: '10 Google Ads Mistakes Costing You Money',
    excerpt: 'Discover the most expensive Google Ads mistakes businesses make and learn how to fix them to improve your ROI.',
    category: 'Google Ads',
    author: 'Magnefiq Team',
    date: 'January 15, 2026',
    slug: '10-google-ads-mistakes-costing-money',
  },
  {
    id: 6,
    title: 'Best Digital Marketing Agency in South Delhi (2026 Guide)',
    excerpt: 'Discover the best digital marketing agency in South Delhi in 2026. Compare services, pricing, and results. Get a free audit from Magnefiq today.',
    category: 'Agency Selection', 
    author: 'Magnefiq Team',
    date: 'January 20, 2026',
    slug: 'best-digital-marketing-agency-south-delhi-2026',
    featured: true,
  },
  {
    id: 7,
    title: 'Best SEO Company in South Delhi for Small Businesses (2026)',
    excerpt: 'Find the best SEO company in South Delhi for small businesses. Local expertise, transparent pricing, and proven results. Get a free SEO audit today.',
    category: 'SEO',
    author: 'Magnefiq Team',
    date: 'February 24, 2026',
    slug: 'best-seo-company-south-delhi',
  },
  {
    id: 8,
    title: 'Google Ads Cost in Delhi: Complete Pricing Guide',
    excerpt: 'What does Google Ads cost in Delhi? Full pricing guide for businesses—CPC, budgets, management fees & how to get the best ROI. Get a free audit.',
    category: 'Google Ads',
    author: 'Magnefiq Team',
    date: 'March 3, 2026',
    slug: 'google-ads-cost-delhi',
  },
]

const categories = ['All', 'SEO', 'Google Ads', 'Strategy', 'Agency Selection', 'Pricing']

export default function BlogPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-gradient-to-b from-background via-background to-card/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-6">
              Digital Marketing <span className="text-accent">Blog</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Expert insights on SEO, Google Ads, social media marketing, and digital growth strategies for South Delhi businesses.
            </p>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
            <h2 className="text-3xl font-bold mb-8">
              Featured <span className="text-accent">Articles</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.filter(post => post.featured).map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <article className="bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/30 transition-all hover:shadow-lg hover:-translate-y-1 h-full flex flex-col">
                    <div className="h-40 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                      <div className="text-6xl font-bold text-accent/30">{post.id}</div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <div className="mb-3">
                        <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/20">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 leading-tight flex-grow">{post.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {post.date}
                          </span>
                        </div>
                        <ArrowRight size={16} className="text-accent" />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>

          {/* All Articles */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8">
              All <span className="text-accent">Articles</span>
            </h2>
            
            {/* Categories */}
            <div className="mb-8 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                    category === 'All'
                      ? 'bg-accent text-accent-foreground border-accent'
                      : 'bg-card text-foreground border-border hover:border-accent/30'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Articles List */}
            <div className="space-y-4">
              {blogPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <article className="bg-card rounded-xl p-6 border border-border hover:border-accent/30 transition-all hover:shadow-md flex items-start justify-between group">
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                          {post.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{post.title}</h3>
                      <p className="text-muted-foreground mb-3">{post.excerpt}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <User size={14} />
                          {post.author}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <ArrowRight className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-accent/10 to-transparent border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Need Expert Help with Your Digital Marketing?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our team is ready to help you implement these strategies and grow your business.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-full font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all hover:scale-105"
            >
              Get Free Strategy Consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
