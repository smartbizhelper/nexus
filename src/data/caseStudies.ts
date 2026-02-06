export const caseStudies = [
  {
    slug: 'connected-vehicle-app',
    title: 'Connected Vehicle Experience App',
    category: 'Development',
    client: 'AutoMotion Inc.',
    industry: 'Automotive',
    year: '2025',
    image: 'https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?w=800&q=80',
    description: 'A revolutionary app allowing users to control vehicle features remotely, resulting in a 40% increase in user engagement.',
    challenge: [
      'Users experienced high latency in remote commands.',
      'Legacy infrastructure unable to handle concurrent requests.',
      'Poor UI resulted in low adoption rates.',
    ],
    solution: 'We built a cloud-native architecture using AWS IoT Core and a React Native mobile app with real-time feedback loops.',
    results: [
      { label: 'Latency Reduction', value: '400ms' },
      { label: 'Active Users', value: '500k+' },
      { label: 'Store Rating', value: '4.8' },
    ],
    testimonial: {
      quote: "Nexus Tech transformed our digital offering. The app is faster, slicker, and our customers love it.",
      author: "Sarah Jenkins",
      role: "CTO, AutoMotion Inc."
    }
  },
  {
    slug: 'fintech-platform',
    title: 'Next-Gen Fintech Platform',
    category: 'Development',
    client: 'FinServe Global',
    industry: 'Finance',
    year: '2024',
    image: 'https://images.pexels.com/photos/3988944/pexels-photo-3988944.jpeg?w=800&q=80',
    description: 'Modernizing a legacy banking core to support microservices and real-time payments.',
    challenge: [
      'Monolithic architecture slowed down feature releases.',
      'Security compliance issues with new regulations.',
      'Data silos prevented unified customer views.',
    ],
    solution: 'Deployed a microservices architecture on Kubernetes, integrating Kafka for real-time data streaming.',
    results: [
      { label: 'Time to Market', value: '-60%' },
      { label: 'Transactions/sec', value: '10k' },
      { label: 'Uptime', value: '99.99%' },
    ],
    testimonial: {
      quote: "A seamless migration that positioned us for the next decade of growth.",
      author: "Michael Chang",
      role: "VP Engineering, FinServe Global"
    }
  },
  {
    slug: 'ai-dashboard',
    title: 'Predictive Analytics Dashboard',
    category: 'AI & Data',
    client: 'RetailGiant',
    industry: 'Retail',
    year: '2024',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?w=800&q=80',
    description: 'AI-driven insights platform for inventory management and demand forecasting.',
    challenge: [
      'Overstocking and stockouts causing revenue loss.',
      'Manual spreadsheet analysis was error-prone.',
      'Lack of real-time visibility into supply chain.',
    ],
    solution: 'Implemented a custom ML model for demand prediction integrated into an intuitive Next.js dashboard.',
    results: [
      { label: 'Inventory Costs', value: '-25%' },
      { label: 'Forecasting Accuracy', value: '94%' },
      { label: 'ROI', value: '300%' },
    ],
    testimonial: {
      quote: "Data is now our biggest asset, thanks to the insights unlocked by Nexus Tech.",
      author: "Elena Rodriguez",
      role: "Head of Supply Chain, RetailGiant"
    }
  },
];
