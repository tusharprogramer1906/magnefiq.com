export const getSiteUrl = () => {
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://magnefiq.in'
}

export const getLocalBusinessSchema = () => {
  const siteUrl = getSiteUrl()
  
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#organization`,
    name: 'Magnefiq',
    alternateName: 'Magnefiq Digital Marketing Agency',
    url: siteUrl,
    logo: `${siteUrl}/Magnefiq.svg`,
    image: `${siteUrl}/Magnefiq.svg`,
    telephone: '+91-8527350322',
    email: 'magnefiq.co@gmail.com',
    slogan: 'Be Seen. Be Chosen.',
    description: 'Magnefiq is a results-driven digital marketing agency in South Delhi, India, specializing in SEO, local SEO, social media marketing, Google Ads, and website development. We help South Delhi businesses achieve top Google rankings, dominate local search results, and drive measurable growth through data-driven strategies.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Chattarpur',
      addressLocality: 'South Delhi',
      addressRegion: 'Delhi',
      postalCode: '110030',
      addressCountry: 'IN',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'South Delhi',
      },
      {
        '@type': 'City',
        name: 'Greater Kailash',
      },
      {
        '@type': 'City',
        name: 'Saket',
      },
      {
        '@type': 'City',
        name: 'Hauz Khas',
      },
      {
        '@type': 'City',
        name: 'Lajpat Nagar',
      },
    ],
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '28.4914',
      longitude: '77.1882',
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
      '@type': 'LocalBusiness',
      name: 'Magnefiq',
      url: siteUrl,
      telephone: '+91-8527350322',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'South Delhi',
        addressRegion: 'Delhi',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'South Delhi',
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
