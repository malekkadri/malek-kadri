import type { Metadata } from 'next'
import { PortfolioGame } from '@/components/portfolio-game'
import { getContributions } from '@/lib/github-contributions'

export const metadata: Metadata = {
  title: 'Game Mode — Digital District',
  description: 'Explore the portfolio as a robot in six interactive zones.',
}

export const revalidate = 3600

export default async function GamePage() {
  const contributions = await getContributions()
  return <PortfolioGame contributions={contributions} />
}
