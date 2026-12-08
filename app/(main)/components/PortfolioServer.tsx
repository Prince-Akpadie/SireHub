// app/(main)/components/PortfolioServer.tsx
import { client } from '@/sanity/lib/client'
import { PROJECTS_QUERY } from '@/sanity/lib/queries'
import Portfolio from './Portfolio' // Your existing client component

export default async function PortfolioServer() {
  const projects = await client.fetch(PROJECTS_QUERY)

  // Pass the fetched data to your interactive client component
  return <Portfolio projects={projects} />
}