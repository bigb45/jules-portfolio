import { client } from '@/sanity/client'

export interface Project {
  _id: string
  title: string
  slug: { current: string }
  description: string
  categories: string[]
  publishedAt: string
}

export interface Verdict {
  _id: string
  critic: string
  role: string
  content: string
  rating: number
}

const mockProjects: Project[] = [
  {
    _id: '1',
    title: 'Aura Design System',
    slug: { current: 'aura-design-system' },
    description: 'A minimalist, light-driven design system for modern web applications.',
    categories: ['UI/UX', 'React'],
    publishedAt: '2024-01-15',
  },
  {
    _id: '2',
    title: 'Nebula Analytics',
    slug: { current: 'nebula-analytics' },
    description: 'Real-time data visualization platform with a focus on celestial aesthetics.',
    categories: ['Data Viz', 'Next.js'],
    publishedAt: '2023-11-20',
  },
  {
    _id: '3',
    title: 'Echo OS',
    slug: { current: 'echo-os' },
    description: 'A conceptual operating system interface exploring spatial computing.',
    categories: ['Product Design', 'Framer Motion'],
    publishedAt: '2024-02-10',
  }
]

const mockVerdicts: Verdict[] = [
  {
    _id: 'v1',
    critic: 'The Design Vanguard',
    role: 'Publication',
    content: 'An absolute masterclass in restraint and visual rhythm. Every pixel feels intentional.',
    rating: 5,
  },
  {
    _id: 'v2',
    critic: 'Sarah J. Miller',
    role: 'Creative Director at Loom',
    content: 'The way the motion is handled is something I haven’t seen in years. Truly unique.',
    rating: 4.8,
  },
  {
    _id: 'v3',
    critic: 'TechPulse',
    role: 'Tech Blog',
    content: 'Revolutionary approach to spatial UI. Echo OS is a glimpse into the future.',
    rating: 5,
  }
]

export async function getProjects(): Promise<Project[]> {
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === 'placeholder' || !process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return mockProjects
  }
  return client.fetch(`*[_type == "project"] | order(publishedAt desc)`)
}

export async function getVerdicts(): Promise<Verdict[]> {
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === 'placeholder' || !process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return mockVerdicts
  }
  return client.fetch(`*[_type == "verdict"]`)
}
