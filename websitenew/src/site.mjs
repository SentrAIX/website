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
// A menu has "items" (one card per link) or "columns" (one per product: a card for the product page, then links into it).
// "label" puts a small heading over a menu's items.
export const nav = [
  {
    label: 'Products', id: 'products', wide: true,
    columns: [
      {
        href: '/testaix', title: 'TestAIx', chip: ['live', 'Live'], text: 'AI testing for web apps. Walks your customer journeys before every release and brings the evidence.',
        links: [
          ['/testaix#how-it-works', 'How it works'],
          ['/testaix/probe', 'Probe'],
          ['/testaix/evidence-pack', 'Sample evidence pack'],
          ['/testaix/integrations', 'Integrations'],
          ['/testaix/azure', 'Azure deployment'],
          ['/testaix/governed-autonomy', 'Governed autonomy'],
          ['/pricing', 'Plans'],
        ],
      },
      {
        href: '/appaix', title: 'AppAIx', chip: ['soon', 'In development'], text: 'Describe the business app you need. AI builds it, and a person approves it.',
        links: [
          ['/appaix#how', 'How it works'],
          ['/appaix#integrations', 'Integrations'],
          ['/appaix/solutions', 'Solutions by team'],
          ['/appaix#partners', 'Design partners'],
        ],
      },
    ],
  },
  {
    label: 'Teams', id: 'teams', wide: true,
    groups: [
      { label: 'TestAIx by team', items: [
        { href: '/solutions/engineering', title: 'Engineering', text: 'Merge and still sleep well' },
        { href: '/solutions/qa', title: 'QA and test', text: 'More time for real testing' },
        { href: '/use-cases#everyone', title: 'Everyone else', text: 'Product, support, security, leadership' },
      ] },
      { label: 'TestAIx by industry', items: [
        { href: '/solutions/b2b-saas', title: 'B2B SaaS', text: 'Signup to paid to permissions' },
      ] },
      { label: 'AppAIx by team', items: [
        { href: '/appaix/solutions/operations', title: 'Operations', text: 'Internal tools without the queue' },
        { href: '/appaix/solutions/finance', title: 'Finance', text: 'Approvals, trackers and reports' },
        { href: '/appaix/solutions/it', title: 'IT and platform', text: 'Say yes to internal apps, safely' },
      ] },
    ],
  },
  {
    label: 'Resources', id: 'resources',
    items: [
      { href: '/resources', title: 'Blog', text: 'Notes on release decisions' },
      { href: '/faq', title: 'QnA', text: 'Questions teams ask us' },
      { href: '/case-studies', title: 'Customers', text: 'Teams already working with us' },
      { href: '/tools', title: 'Free tools', text: 'Scorecards, checklists, calculators' },
      { href: '/resources/release-day-bugs', title: 'Bug library', text: '12 bugs unit tests miss' },
      { href: '/croaky', title: 'Meet Captain Croak', text: 'The bug-eating frog in TestAIx' },
    ],
  },
  {
    label: 'Company', id: 'company',
    items: [
      { href: '/company', title: 'About SentrAIx', text: 'Why we build AI that keeps people in charge' },
      { href: '/company/partners', title: 'Partners', text: 'Marketplace and delivery partners' },
      { href: '/company/join-the-team', title: 'Careers', text: 'Work with us' },
      { href: '/security', title: 'Security', text: 'Where we stand today' },
      { href: '/contact', title: 'Contact', text: 'Talk to us' },
    ],
  },
  { label: 'TestAIx pricing', href: '/pricing', id: 'pricing' },
];

export const footer = [
  { title: 'Products', links: [['/testaix', 'TestAIx'], ['/testaix/integrations', 'TestAIx integrations'], ['/testaix/azure', 'TestAIx on Azure'], ['/pricing', 'TestAIx plans'], ['/testaix/probe', 'Probe'], ['/testaix/evidence-pack', 'Sample evidence pack'], ['/testaix/journey-check', 'Journey Check'], ['/testaix/vs-playwright', 'TestAIx vs Playwright'], ['/testaix/vs-qa-contractor', 'TestAIx vs a QA contractor'], ['/appaix', 'AppAIx'], ['/appaix/solutions', 'AppAIx solutions'], ['/appaix#partners', 'AppAIx design partners']] },
  { title: 'Teams', links: [['/solutions/engineering', 'Engineering'], ['/solutions/qa', 'QA and test'], ['/solutions/b2b-saas', 'B2B SaaS'], ['/use-cases', 'All teams'], ['/appaix/solutions/operations', 'AppAIx for operations'], ['/appaix/solutions/finance', 'AppAIx for finance'], ['/appaix/solutions/it', 'AppAIx for IT']] },
  { title: 'Resources', links: [['/resources', 'Blog'], ['/faq', 'QnA'], ['/case-studies', 'Customers'], ['/tools', 'Free tools'], ['/resources/release-day-bugs', 'Bug library'], ['/tools/qa-cost-calculator', 'QA cost calculator'], ['/croaky', 'Meet Captain Croak']] },
  { title: 'Company', links: [['/company', 'About'], ['/company/partners', 'Partners'], ['/company/join-the-team', 'Careers'], ['/security', 'Security'], ['/disclaimer', 'Responsible use'], ['/contact', 'Contact']] },
];

export const legal = [['/privacy', 'Privacy'], ['/terms', 'Terms']];

// Structured data for the products, referenced by pages with "schema: testaix" / "schema: appaix".
export const products = {
  testaix: {
    '@type': 'SoftwareApplication',
    '@id': 'https://sentraix.com/#testaix',
    name: 'TestAIx',
    url: 'https://sentraix.com/testaix',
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
