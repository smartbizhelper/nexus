import { Briefcase, Monitor, Settings, BarChart3, HandCoins } from 'lucide-react';

export const services = [
  {
    id: 'business-strategy',
    title: 'Business Strategy',
    icon: Briefcase,
    description: 'Business model structuring, market research, go-to-market strategy, pricing, growth planning, and execution roadmaps.',
    slug: 'business-strategy',
    outcome: 'Clear direction and scalable growth strategy.',
    items: [
      {
        title: 'Business Model Structuring',
        slug: 'business-model-structuring',
        description: 'Design and refine your business model for sustainable revenue and competitive advantage.',
        features: ['Revenue Model Design', 'Value Proposition Canvas', 'Competitive Positioning'],
        image: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Go-to-Market Strategy',
        slug: 'go-to-market-strategy',
        description: 'Structured market entry and launch plans tailored to your target audience and growth phase.',
        features: ['Market Research', 'Launch Planning', 'Channel Strategy'],
        image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Growth Planning',
        slug: 'growth-planning',
        description: 'Scalable growth frameworks with clear milestones and execution roadmaps.',
        features: ['Growth Frameworks', 'KPI Definition', 'Execution Roadmaps'],
        image: 'https://images.pexels.com/photos/6476808/pexels-photo-6476808.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
  {
    id: 'technology-solutions',
    title: 'Technology & Digital',
    icon: Monitor,
    description: 'Technology architecture planning, product and platform advisory, web and application strategy, automation, system integration, and tech vendor selection.',
    slug: 'technology-solutions',
    outcome: 'Technology that supports business goals and long-term scale.',
    items: [
      {
        title: 'Technology Architecture',
        slug: 'technology-architecture',
        description: 'End-to-end technology architecture planning aligned with your business roadmap.',
        features: ['System Design', 'Cloud Strategy', 'Scalability Planning'],
        image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Product & Platform Advisory',
        slug: 'product-platform-advisory',
        description: 'Strategic guidance on product development, platform selection, and digital roadmap.',
        features: ['Product Strategy', 'Platform Evaluation', 'Technology Roadmap'],
        image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Automation & Integration',
        slug: 'automation-integration',
        description: 'Streamline workflows with smart automation and seamless system integrations.',
        features: ['Workflow Automation', 'API Integration', 'Tech Vendor Selection'],
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
  {
    id: 'operations',
    title: 'Operations & Process',
    icon: Settings,
    description: 'Operational workflows, process optimisation, automation strategy, and internal system design.',
    slug: 'operations-process',
    outcome: 'Efficient operations and execution capability.',
    items: [
      {
        title: 'Process Optimisation',
        slug: 'process-optimisation',
        description: 'Streamline and optimise business processes for maximum efficiency and output.',
        features: ['Workflow Mapping', 'Bottleneck Analysis', 'Process Redesign'],
        image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Internal Systems Design',
        slug: 'internal-systems-design',
        description: 'Design internal tools and systems that scale with your team and operations.',
        features: ['Tool Selection', 'Systems Architecture', 'Team Workflows'],
        image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
  {
    id: 'financial-planning',
    title: 'Financial Planning',
    icon: BarChart3,
    description: 'Financial projections, unit economics, budgeting, and strategic business planning.',
    slug: 'financial-planning',
    outcome: 'Financial clarity for decision-making and growth.',
    items: [
      {
        title: 'Financial Projections',
        slug: 'financial-projections',
        description: 'Build robust financial models with revenue projections, cost structures, and scenario analysis.',
        features: ['Revenue Modelling', 'Scenario Analysis', 'Cash Flow Planning'],
        image: 'https://images.pexels.com/photos/6693661/pexels-photo-6693661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Unit Economics & Budgeting',
        slug: 'unit-economics-budgeting',
        description: 'Deep analysis of unit economics, cost structures, and budget planning for growth.',
        features: ['Unit Economics', 'Budget Framework', 'Margin Analysis'],
        image: 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
  {
    id: 'fundraising',
    title: 'Fundraising Advisory',
    icon: HandCoins,
    description: 'Investment readiness, pitch deck narrative, fundraising strategy, and advisory support during capital raises.',
    slug: 'fundraising-advisory',
    outcome: 'Advisory-led fundraising support for eligible clients.',
    items: [
      {
        title: 'Investment Readiness',
        slug: 'investment-readiness',
        description: 'Prepare your business for investor conversations with structured readiness assessments.',
        features: ['Readiness Assessment', 'Investor Materials', 'Due Diligence Prep'],
        image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
      {
        title: 'Pitch Deck & Fundraising Strategy',
        slug: 'pitch-deck-strategy',
        description: 'Craft compelling investor narratives and fundraising strategies aligned with your business stage.',
        features: ['Pitch Deck Narrative', 'Fundraising Strategy', 'Investor Targeting'],
        image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      },
    ],
  },
];
