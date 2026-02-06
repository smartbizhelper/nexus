export const navigation = {
  main: [
    {
      name: 'Services',
      href: '/services',
      isMegaMenu: true,
      items: [
        {
          category: 'Development',
          links: [
            { name: 'Web Development', href: '/services/web-development' },
            { name: 'Mobile Apps', href: '/services/mobile-apps' },
            { name: 'API Development', href: '/services/api-development' },
            { name: 'Microservices', href: '/services/microservices' },
          ],
        },
        {
          category: 'Design',
          links: [
            { name: 'UI/UX Design', href: '/services/ui-ux-design' },
            { name: 'Design Systems', href: '/services/design-systems' },
            { name: 'Prototyping', href: '/services/prototyping' },
          ],
        },
        {
          category: 'AI & Data',
          links: [
            { name: 'ML Solutions', href: '/services/ml-solutions' },
            { name: 'Data Analytics', href: '/services/data-analytics' },
            { name: 'AI Chatbots', href: '/services/ai-chatbots' },
          ],
        },
        {
          category: 'Cloud',
          links: [
            { name: 'Cloud Migration', href: '/services/cloud-migration' },
            { name: 'DevOps', href: '/services/devops' },
            { name: 'Kubernetes', href: '/services/kubernetes' },
          ],
        },
      ],
    },
    { name: 'Work', href: '/work', isMegaMenu: false },
    { name: 'Clients', href: '/clients', isMegaMenu: false },
    { name: 'About Us', href: '/about', isMegaMenu: false },
  ],
  footer: {
    quickLinks: [
      { name: 'Work', href: '/work' },
      { name: 'Clients', href: '/clients' },
      { name: 'About Us', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
    social: [
      { name: 'LinkedIn', href: '#', icon: 'Linkedin' },
      { name: 'GitHub', href: '#', icon: 'Github' },
      { name: 'YouTube', href: '#', icon: 'Youtube' },
      { name: 'Instagram', href: '#', icon: 'Instagram' },
      { name: 'Twitter', href: '#', icon: 'Twitter' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Terms of Service', href: '/terms-of-service' },
      { name: 'Cookie Policy', href: '/cookie-policy' },
    ],
  },
};
