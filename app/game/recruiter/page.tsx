import type { Metadata } from 'next'
import { RecruiterTour } from '@/components/recruiter-tour'
import { getContributions } from '@/lib/github-contributions'
export const metadata:Metadata={title:'Recruiter Speedrun — Malek Kadri',description:'A short, guided portfolio tour of projects, professional experience, technical skills and open-source contributions.'}
export const revalidate=3600
export default async function RecruiterPage(){return <RecruiterTour contributions={await getContributions()}/>}
