import { defineField, defineType } from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'type',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Client Work', value: 'client' },
          { title: 'Solutions', value: 'demo' },
          { title: 'Personal', value: 'personal' },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      description: 'Shows on the project card in the grid',
    }),
    defineField({ name: 'problem', title: 'The Problem', type: 'text' }),
    defineField({ name: 'approach', title: 'Our Approach', type: 'text' }),
    defineField({ name: 'outcome', title: 'The Outcome', type: 'text' }),
    defineField({
      name: 'technologies',
      title: 'Technologies',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt Text', type: 'string' }],
    }),
    
    // --- NEW: CLIENT REVIEW SECTION ---
    defineField({
      name: 'review',
      title: 'Client Review',
      type: 'object',
      description: 'Optional: Add a real Google review for this project',
      fields: [
        defineField({ 
          name: 'author', 
          title: 'Client Name', 
          type: 'string' 
        }),
        defineField({ 
          name: 'rating', 
          title: 'Rating (1-5)', 
          type: 'number', 
          validation: (r) => r.min(1).max(5) 
        }),
        defineField({ 
          name: 'text', 
          title: 'Review Text', 
          type: 'text' 
        }),
        defineField({ 
          name: 'googleLink', 
          title: 'Link to Google Review', 
          type: 'url',
          description: 'Paste your Google Reviews link so clients can verify'
        }),
      ]
    }),
  ],
})