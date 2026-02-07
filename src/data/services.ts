import { Code, Palette, Brain, Cloud, Target, GraduationCap } from 'lucide-react';

export const services = [
  {
    id: 'development',
    title: 'Development',
    icon: Code,
    description: 'Scalable software solutions built with modern technologies.',
    slug: 'development',
    items: [
      {
        title: 'Web Development',
        slug: 'web-development',
        description: 'High-performance web applications using Next.js and React.',
        features: ['SPA & PWA', 'Server-Side Rendering', 'Performance Optimization'],
        image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Mobile Apps',
        slug: 'mobile-apps',
        description: 'Native and cross-platform mobile experiences.',
        features: ['iOS & Android', 'React Native', 'Flutter'],
        image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'API Development',
        slug: 'api-development',
        description: 'Robust and secure APIs for seamless integration.',
        features: ['RESTful & GraphQL', 'OAuth 2.0 Security', 'Documentation (Swagger)'],
        image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Microservices',
        slug: 'microservices',
        description: 'Decoupled, independently deployable services.',
        features: ['Containerization', 'Service Discovery', 'Fault Tolerance'],
        image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
  {
    id: 'design',
    title: 'Design',
    icon: Palette,
    description: 'Human-centered design that delights users and drives conversion.',
    slug: 'design',
    items: [
      {
        title: 'UI/UX Design',
        slug: 'ui-ux-design',
        description: 'Intuitive interfaces and engaging user experiences.',
        features: ['User Research', 'Wireframing', 'Visual Design'],
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Design Systems',
        slug: 'design-systems',
        description: 'Consistent, scalable, and reusable implementation of design.',
        features: ['Component Libraries', 'Style Guides', 'Design Tokens'],
        image: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Prototyping',
        slug: 'prototyping',
        description: 'High-fidelity prototypes to test and validate ideas.',
        features: ['Interactive Mockups', 'User Testing', 'Rapid Iteration'],
        image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    icon: Brain,
    description: 'Intelligent solutions to unlock the power of your data.',
    slug: 'ai-data',
    items: [
      {
        title: 'ML Solutions',
        slug: 'ml-solutions',
        description: 'Custom machine learning models for predictive analytics.',
        features: ['Predictive Modeling', 'NLP', 'Computer Vision'],
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Data Analytics',
        slug: 'data-analytics',
        description: 'Actionable insights derived from complex data sets.',
        features: ['Big Data Processing', 'Visualization', 'BI Dashboards'],
        image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'AI Chatbots',
        slug: 'ai-chatbots',
        description: 'Intelligent conversational agents for customer support.',
        features: ['LLM Integration', 'Context Awareness', 'Multi-channel Support'],
        image: 'https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: Cloud,
    description: 'Robust infrastructure for speed, security, and scale.',
    slug: 'cloud-devops',
    items: [
      {
        title: 'Cloud Migration',
        slug: 'cloud-migration',
        description: 'Seamless transition to AWS, Azure, or GCP.',
        features: ['Strategy', 'Execution', 'Optimization'],
        image: 'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'DevOps',
        slug: 'devops',
        description: 'Automating software delivery and infrastructure management.',
        features: ['CI/CD Pipelines', 'Infrastructure as Code', 'Monitoring & Alerting'],
        image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Kubernetes',
        slug: 'kubernetes',
        description: 'Orchestrating containerized applications at scale.',
        features: ['Cluster Management', 'Auto-scaling', 'Security Hardening'],
        image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
  {
    id: 'strategy',
    title: 'Strategy',
    icon: Target,
    description: 'Digital transformation strategies aligned with business goals.',
    slug: 'digital-strategy',
    items: [],
  },
  {
    id: 'training',
    title: 'Training',
    icon: GraduationCap,
    description: 'Upskilling teams in the latest technologies and best practices.',
    slug: 'developer-training',
    items: [],
  },
];
