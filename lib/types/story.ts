import { ReactNode } from 'react'

export interface StoryPage {
  id: number
  title: string
  emoji?: string
  backgroundImage: string
  content: ReactNode
  cta?: string
}

export type StoryData = StoryPage[]

