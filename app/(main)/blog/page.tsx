export const dynamic = 'force-dynamic'

import BlogServer from '../components/BlogServer'

export const metadata = {
  title: 'Blog | SireHub',
  description: 'Insights on web development, design, and digital strategy in Ghana.',
}

export default function BlogPage() {
  return (
    <main className="pt-20">
      <BlogServer />
    </main>
  )
}
