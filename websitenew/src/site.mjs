// Site-wide data: one place for the origin, navigation, footer, company and product facts.
// Pages read from here through layout.mjs; nothing in this file is page copy.

export const site = {
  origin: 'https://sentraix.com',
  name: 'SentrAIx',
  tagline: 'AI that does the work. People who make the call.',
  locale: 'en_US',
  themeColor: '#FFFFFF',
  gaId: 'G-QPH4NJWWVS',
  // Default share image (1200x630). Pages can set their own with "image:" in front matter.
  ogImage: { src: '/assets/images/og-sentraix.png', width: 1200, height: 630, alt: 'SentrAIx: AI that does the work. People who make the call.' },
  logo: '/assets/images/sentraix-logo-512.png',
  signIn: 'https://app.testaix.sentraix.com',
  sameAs: [
    'https://www.linkedin.com/company/sentraix/',
    'https://www.youtube.com/@SentrAIxllc',
    'https://twitter.com/SentrAIx',
    'https://www.g2.com/products/smarttestaix/reviews',
    'https://www.producthunt.com/products/smarttestaix',
  ],
  address: { addressLocality: 'Aurora', addressRegion: 'IL', addressCountry: 'US' },
};

// Main navigation. "section" ties a page (front matter "section:") to the item it highlights.
export const nav = [
  {
    label: 'Products', id: 'products', wide: true,
    items: [
      { href: '/product', title: 'TestAIx', chip: ['live', 'Live'], text: 'AI testing for web apps. Walks your customer journeys before every release and brings the evidence.' },
      { href: '/appaix', title: 'AppAIx', chip: ['soon', 'In development'], text: 'Describe the business app you need. AI builds it, and a person approves it.' },
    ],
    foot: [
      { href: '/pricing', label: 'TestAIx plans' },
      { href: '/product/azure', label: 'Azure deployment' },
      { href: '/product/governed-autonomy', label: 'Governed autonomy' },
      { href: '/security', label: 'Security' },
    ],
  },
  {
    label: 'Company', id: 'company',
    items: [
      { href: '/company', title: 'About SentrAIx', text: 'Why we build AI that keeps people in charge' },
      { href: '/case-studies', title: 'Customers', text: 'Teams already working with us' },
      { href: '/company/partners', title: 'Partners', text: 'Marketplace and delivery partners' },
      { href: '/company/join-the-team', title: 'Careers', text: 'Work with us' },
    ],
  },
  { label: 'Pricing', href: '/pricing', id: 'pricing' },
  { label: 'Blog', href: '/resources', id: 'resources' },
  { label: 'Contact', href: '/contact', id: 'contact' },
];

export const footer = [
  { title: 'Products', links: [['/product', 'TestAIx'], ['/appaix', 'AppAIx'], ['/pricing', 'TestAIx plans'], ['/product/integrations', 'Integrations']] },
  { title: 'Trust', links: [['/product/governed-autonomy', 'Governed autonomy'], ['/product/azure', 'Azure deployment'], ['/security', 'Security'], ['/disclaimer', 'Responsible use']] },
  { title: 'Company', links: [['/company', 'About'], ['/case-studies', 'Customers'], ['/company/partners', 'Partners'], ['/company/join-the-team', 'Careers']] },
  { title: 'Learn', links: [['/resources', 'Blog'], ['/faq', 'QnA'], ['/contact', 'Contact']] },
];

export const legal = [['/privacy', 'Privacy'], ['/terms', 'Terms']];

// Structured data for the products, referenced by pages with "schema: testaix" / "schema: appaix".
export const products = {
  testaix: {
    '@type': 'SoftwareApplication',
    '@id': 'https://sentraix.com/#testaix',
    name: 'TestAIx',
    url: 'https://sentraix.com/product',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    description: 'TestAIx uses governed autonomous AI agents to discover real application workflows, generate end-to-end test cases, execute them, and adapt as applications evolve.',
    brand: { '@id': 'https://sentraix.com/#organization' },
    sameAs: [
      'https://marketplace.microsoft.com/en-us/product/saas/sentraixllc-aurora.smarttestaixsaas3?tab=Overview',
      'https://marketplace.microsoft.com/en-us/product/sentraixllc-aurora.smarttestaixmanapp2?tab=Overview',
      'https://www.g2.com/products/smarttestaix/reviews',
      'https://www.producthunt.com/products/smarttestaix',
    ],
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD', description: 'Free forever: 2 applications, 5 pages per analysis at crawl depth 5, 50 test case executions, AI test case generation and automation.' },
      { '@type': 'Offer', name: 'Individual', price: '39', priceCurrency: 'USD', description: 'Launch price $39 per month (regular $99) for the next 100 users until January 2027. 5 applications, no page or depth limit, 200 test case executions a month; extra executions $25 per 200.' },
      { '@type': 'Offer', name: 'Team', price: '99', priceCurrency: 'USD', description: 'Launch price $99 per month (regular $299) for the next 100 users until January 2027. 10 applications, no page or depth limit, 800 test case executions a month; extra executions $25 per 200.' },
      { '@type': 'Offer', name: 'Enterprise', description: 'Custom pricing: unlimited applications, pages and executions, hosted SaaS or Azure Managed Application.' },
    ],
  },
  appaix: {
    '@type': 'SoftwareApplication',
    '@id': 'https://sentraix.com/#appaix',
    name: 'AppAIx',
    url: 'https://sentraix.com/appaix',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'AppAIx, in development, lets a company describe the business app it needs, builds it as ordinary code and connects it only to systems IT approved. Testing against those systems and evidence for approvers are planned for the first release.',
    brand: { '@id': 'https://sentraix.com/#organization' },
  },
};

// Old-design pages still served from legacy/ until each is rebuilt in src/pages.
// lastmod feeds the sitemap; pages marked noindex in their own HTML are left out of it automatically.
export const legacyLastmod = '2026-11-05';
