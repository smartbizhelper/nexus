export const navigation = {
  main: [
    {
      name: 'Services',
      href: '/services',
      isMegaMenu: true,
      items: [
        {
          category: 'Business Strategy',
          links: [
            { name: 'Business Model Structuring', href: '/services/business-model-structuring' },
            { name: 'Go-to-Market Strategy', href: '/services/go-to-market-strategy' },
            { name: 'Growth Planning', href: '/services/growth-planning' },
          ],
        },
        {
          category: 'Technology & Digital',
          links: [
            { name: 'Technology Architecture', href: '/services/technology-architecture' },
            { name: 'Product & Platform Advisory', href: '/services/product-platform-advisory' },
            { name: 'Automation & Integration', href: '/services/automation-integration' },
          ],
        },
        {
          category: 'Operations & Finance',
          links: [
            { name: 'Process Optimisation', href: '/services/process-optimisation' },
            { name: 'Financial Projections', href: '/services/financial-projections' },
            { name: 'Unit Economics & Budgeting', href: '/services/unit-economics-budgeting' },
          ],
        },
        {
          category: 'Fundraising',
          links: [
            { name: 'Investment Readiness', href: '/services/investment-readiness' },
            { name: 'Pitch Deck & Strategy', href: '/services/pitch-deck-strategy' },
          ],
        },
      ],
    },
    { name: 'How We Work', href: '/process', isMegaMenu: false },
    { name: 'About', href: '/about', isMegaMenu: false },
    { name: 'Blog', href: '/blog', isMegaMenu: false },
  ],
  footer: {
    quickLinks: [
      { name: 'Services', href: '/services' },
      { name: 'How We Work', href: '/process' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
    social: [
      { name: 'LinkedIn', href: '#', icon: 'Linkedin' },
      { name: 'Twitter', href: '#', icon: 'Twitter' },
      { name: 'Instagram', href: '#', icon: 'Instagram' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Terms of Service', href: '/terms-of-service' },
      { name: 'Cookie Policy', href: '/cookie-policy' },
    ],
  },
};
