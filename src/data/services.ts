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
      },
      {
        title: 'Mobile Apps',
        slug: 'mobile-apps',
        description: 'Native and cross-platform mobile experiences.',
        features: ['iOS & Android', 'React Native', 'Flutter'],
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
