import type { Metadata } from 'next'
import { PortfolioGame } from '@/components/portfolio-game'

export const metadata: Metadata = {
  title: 'Game Mode — Digital District',
  description: 'Explore the portfolio as a robot in six interactive zones.',
}

export default function GamePage() {
  return <PortfolioGame />
}
