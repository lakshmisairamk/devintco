/**
 * Single source of truth for DEVINTCO's experimental concepts and prototypes.
 * Every entry is clearly labelled by its actual lab status (no invented clients or metrics).
 */

export const EXPERIMENTS = [
  {
    id: 'exp-01',
    code: 'EXP-01',
    title: 'Spatial Lab',
    category: '3D & Spatial',
    status: 'LAB CONCEPT',
    accent: 'cyan',
    visualType: 'spatial-lab',
    featured: true,
    summary:
      'An interactive 3D web environment exploring lightweight geometric sculptures, camera choreography, and spatial lighting inside the browser.',
    stack: ['React', 'WebGL / SVG', 'Spatial UI'],
  },
  {
    id: 'exp-02',
    code: 'EXP-02',
    title: 'Interface Systems',
    category: 'UI/UX Systems',
    status: 'PROTOTYPE',
    accent: 'violet',
    visualType: 'interface-systems',
    featured: true,
    summary:
      'A modular dark-mode design system and accessible component library built with Tailwind CSS v4 tokens, typography scales, and focus-first ergonomics.',
    stack: ['Tailwind v4', 'Design Tokens', 'Accessibility'],
  },
  {
    id: 'exp-03',
    code: 'EXP-03',
    title: 'Web Architecture',
    category: 'Web Engineering',
    status: 'IN DEVELOPMENT',
    accent: 'cyan',
    visualType: 'web-architecture',
    featured: true,
    summary:
      'A high-speed single-page application blueprint combining client-side routing, clean data separation, and edge-ready static deployment.',
    stack: ['React Router', 'Vite', 'Modern JS'],
  },
  {
    id: 'exp-04',
    code: 'EXP-04',
    title: 'Intelligent Workflows',
    category: 'Automation',
    status: 'LAB CONCEPT',
    accent: 'violet',
    visualType: 'intelligent-workflows',
    featured: true,
    summary:
      'A concept for connecting web interfaces with automated backend triggers, structured form routing, and streamlined operational pipelines.',
    stack: ['APIs', 'Automation', 'Webhooks'],
  },
]

export const EXPERIMENT_CATEGORIES = [
  'All',
  ...new Set(EXPERIMENTS.map((experiment) => experiment.category)),
]
