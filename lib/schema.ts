export const getSiteUrl = () => {
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://magnefiq.in'
}

export const getLocalBusinessSchema = () => {
  const siteUrl = getSiteUrl()
  
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Magnefiq',
    alternateName: 'Magnefiq Digital Marketing Agency',
    url: siteUrl,
    logo: `${siteUrl}/Magnefiq.svg`,
    image: `${siteUrl}/Magnefiq.svg`,
    telephone: ['+91-8527350322', '+1 (562) 228-9910'],
    email: 'magnefiq.co@gmail.com',
    slogan: 'Be Seen. Be Chosen.',
    description: 'Magnefiq is a performance-driven digital marketing agency helping businesses worldwide grow through SEO, paid advertising, social media marketing, Google Ads, and website development. We help growth-focused businesses achieve top rankings and drive measurable growth through data-driven strategies.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Chattarpur',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110030',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    sameAs: [
      'https://www.instagram.com/magnefiq.co/',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '15',
      bestRating: '5',
      worstRating: '1',
    },
  }
}

export const getServiceSchema = (serviceType: string, serviceName: string, description: string) => {
  const siteUrl = getSiteUrl()
  
  const servicePaths: Record<string, string> = {
    'SEO & Local SEO': '/services/seo',
    'Social Media Marketing': '/services/social-media',
    'Google Ads / PPC': '/services/google-ads',
    'Website Design & Development': '/services/web-design',
    'Branding & Content Creation': '/services/branding-content',
    'Marketing Automation': '/services/marketing-automation',
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: serviceType,
    name: serviceName,
    description: description,
    provider: {
      '@type': 'Organization',
      name: 'Magnefiq',
      url: siteUrl,
      telephone: ['+91-8527350322', '+15622289910'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'New Delhi',
        addressRegion: 'Delhi',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${siteUrl}${servicePaths[serviceName] || ''}`,
      serviceType: 'Online',
    },
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'INR',
    },
  }
}

export const getArticleSchema = (params: {
  headline: string
  description: string
  slug: string
  datePublished: string
  dateModified: string
  authorName?: string
}) => {
  const siteUrl = getSiteUrl()
  const url = `${siteUrl}/blog/${params.slug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    url,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: {
      '@type': 'Organization',
      name: params.authorName || 'Magnefiq Team',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Magnefiq',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/Magnefiq.svg`,
      },
    },
  }
}

export const getFAQSchema = (faqs: { question: string; answer: string }[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}
