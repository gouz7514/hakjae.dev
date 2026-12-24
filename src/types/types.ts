export interface IconProps {
  className?: string
}

export interface Post {
  id: string
  title: string
  summary: string
  tags: string[]
  date: string
  series?: string
}

export type WorkCategory = 'web' | 'app' | 'etc'

export interface WorkItem {
  id: string
  title: string
  summary: string
  category: WorkCategory
  image?: string
  links: Array<{ label: string; url: string }>
  date: string
}
