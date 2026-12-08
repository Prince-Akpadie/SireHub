import { groq } from 'next-sanity'

export const PROJECTS_QUERY = groq`
  *[_type == "project"] | order(_createdAt desc) {
    _id,
    title,
    type,
    shortDescription,
    problem,
    approach,
    outcome,
    technologies,
    mainImage {
      asset,
      alt
    },
    review {
      author,
      rating,
      text,
      googleLink
    }
  }
`