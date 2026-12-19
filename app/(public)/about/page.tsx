import { Metadata } from 'next'
import AboutClient from './AboutClient'

export const metadata: Metadata = {
  title: 'About JB Lawn Care & Hauling | East Bay Lawn & Hauling Experts',
  description: 'Learn about JB Lawn Care & Hauling — a locally owned lawn care, junk removal, and hauling company based in Alameda and serving Oakland, Hayward, Fremont, and the rest of the East Bay. Fully insured, 5.0★ rated on Google.',
}

export default function AboutPage() {
  return <AboutClient />
}
