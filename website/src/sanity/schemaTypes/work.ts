import { defineArrayMember, defineField, defineType } from 'sanity';

export const workType = defineType({
  name: 'work',
  title: 'Work / Case Study',
  type: 'document',
  groups: [
    { name: 'general', title: 'General Info', default: true },
    { name: 'home', title: 'Home Selected Works' },
    { name: 'media', title: 'Media & Screens' },
    { name: 'caseStudy', title: 'Case Study Details' },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [
        { field: 'order', direction: 'asc' },
        { field: 'year', direction: 'desc' },
      ],
    },
    {
      title: 'Home Page Order',
      name: 'homeOrderAsc',
      by: [
        { field: 'featuredOnHome', direction: 'desc' },
        { field: 'homeOrder', direction: 'asc' },
        { field: 'order', direction: 'asc' },
      ],
    },
    {
      title: 'Year (Newest First)',
      name: 'yearDesc',
      by: [{ field: 'year', direction: 'desc' }],
    },
  ],
  fields: [
    // General Info
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'general',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'index',
      title: 'Display Index (e.g. 01, 02)',
      type: 'string',
      group: 'general',
      initialValue: '01',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Works Page Sort Order',
      type: 'number',
      group: 'general',
      description: 'Lower numbers appear first on /works (e.g. 1, 2, 3).',
      initialValue: 1,
    }),
    defineField({
      name: 'client',
      title: 'Client Name',
      type: 'string',
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      group: 'general',
      initialValue: '2025',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'general',
      options: {
        list: [
          { title: 'Education', value: 'Education' },
          { title: 'Enterprise', value: 'Enterprise' },
          { title: 'Industrial', value: 'Industrial' },
          { title: 'Real Estate', value: 'Real Estate' },
          { title: 'SaaS', value: 'SaaS' },
          { title: 'Agency', value: 'Agency' },
          { title: 'Portfolio', value: 'Portfolio' },
        ],
      },
      initialValue: 'Enterprise',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Your Role',
      type: 'string',
      group: 'general',
      initialValue: 'UI/UX Design & Front-End Development',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'timeline',
      title: 'Timeline',
      type: 'string',
      group: 'general',
      initialValue: '4 weeks',
    }),
    defineField({
      name: 'summary',
      title: 'Short Summary',
      type: 'text',
      rows: 3,
      group: 'general',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live Website URL',
      type: 'url',
      group: 'general',
      description: 'Leave empty to display "In deployment" on the detail page.',
    }),

    // Home Selected Works Controls (shown in both General Info & Home tabs)
    defineField({
      name: 'featuredOnHome',
      title: 'Show in Home Page Selected Works',
      type: 'boolean',
      group: ['general', 'home'],
      description:
        'Enable this to display this project inside the Selected Works showcase on the home page.',
      initialValue: false,
    }),
    defineField({
      name: 'homeOrder',
      title: 'Home Page Order',
      type: 'number',
      group: ['general', 'home'],
      description:
        'Controls order on the home page when Featured is enabled (lower numbers first).',
      hidden: ({ document }) => !document?.featuredOnHome,
    }),
    defineField({
      name: 'homeImage',
      title: 'Home Page Cover Image (3:4 Portrait)',
      type: 'image',
      group: ['general', 'home', 'media'],
      options: { hotspot: true },
      description:
        'Dedicated portrait image for Home Page Selected Works (3:4 aspect ratio, e.g. 900×1200px). Falls back to Cover Image if left empty.',
      hidden: ({ document }) => !document?.featuredOnHome,
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Describe the home page portrait image for accessibility.',
        }),
      ],
    }),
    defineField({
      name: 'homeImageUrl',
      title: 'Home Page External Image URL (Optional Fallback)',
      type: 'url',
      group: ['home', 'media'],
      description: 'Used automatically if no Home Page Cover Image is uploaded above.',
      hidden: ({ document }) => !document?.featuredOnHome,
    }),
    defineField({
      name: 'galleryText',
      title: 'Home Gallery Caption',
      type: 'string',
      group: 'home',
      description:
        'One-line caption shown on the home page gallery card (supports <b>bold</b> tags).',
    }),
    defineField({
      name: 'linkLabel',
      title: 'Card Link Label',
      type: 'string',
      group: 'home',
      initialValue: 'View case study',
    }),

    // Media & Screens
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Describe the project screenshot for accessibility.',
        }),
      ],
    }),
    defineField({
      name: 'coverImageUrl',
      title: 'External Cover Image URL (Optional Fallback)',
      type: 'url',
      group: 'media',
      description: 'Used automatically if no Cover Image is uploaded above.',
    }),
    defineField({
      name: 'alt',
      title: 'Default Image Alt Text',
      type: 'string',
      group: 'media',
    }),
    defineField({
      name: 'walkthroughVideo',
      title: 'Walkthrough Video File (MP4 / WebM)',
      type: 'file',
      group: 'media',
      options: {
        accept: 'video/*',
      },
      description: 'Upload a looping walkthrough screen recording.',
    }),
    defineField({
      name: 'videoUrl',
      title: 'External Walkthrough Video URL (Optional Fallback)',
      type: 'url',
      group: 'media',
      description: 'Used if no video file is uploaded directly to Sanity.',
    }),
    defineField({
      name: 'gallery',
      title: 'Case Study Screenshots',
      type: 'array',
      group: 'media',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'galleryShot',
          fields: [
            defineField({
              name: 'image',
              title: 'Screenshot',
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt Text',
                  type: 'string',
                }),
              ],
            }),
            defineField({
              name: 'imageUrl',
              title: 'External Screenshot URL (Optional Fallback)',
              type: 'url',
            }),
            defineField({
              name: 'alt',
              title: 'Caption / Alt Text',
              type: 'string',
            }),
            defineField({
              name: 'layout',
              title: 'Layout Hint',
              type: 'string',
              options: {
                list: [
                  { title: 'Full Width', value: 'full' },
                  { title: 'Half Width', value: 'half' },
                ],
                layout: 'radio',
              },
              initialValue: 'full',
            }),
          ],
          preview: {
            select: {
              title: 'alt',
              subtitle: 'layout',
              media: 'image',
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || 'Screen',
                subtitle: subtitle ? `Layout: ${subtitle}` : 'Screen shot',
                media,
              };
            },
          },
        }),
      ],
    }),

    // Case Study Details
    defineField({
      name: 'deliverables',
      title: 'Deliverables',
      type: 'array',
      group: 'caseStudy',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'metrics',
      title: 'Outcome Metrics',
      type: 'array',
      group: 'caseStudy',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'value',
              title: 'Metric Value (e.g. 2.4x, 98, < 1.1s)',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Metric Label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: 'value', subtitle: 'label' },
          },
        }),
      ],
    }),
    defineField({
      name: 'challenge',
      title: 'The Challenge',
      type: 'text',
      rows: 4,
      group: 'caseStudy',
    }),
    defineField({
      name: 'approach',
      title: 'Design & Engineering Approach',
      type: 'text',
      rows: 4,
      group: 'caseStudy',
    }),
    defineField({
      name: 'highlights',
      title: 'Execution Highlights',
      type: 'array',
      group: 'caseStudy',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'heading',
              title: 'Heading',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'detail',
              title: 'Detail',
              type: 'text',
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: 'heading', subtitle: 'detail' },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      index: 'index',
      category: 'category',
      featuredOnHome: 'featuredOnHome',
      media: 'coverImage',
    },
    prepare({ title, index, category, featuredOnHome, media }) {
      const prefix = index ? `${index} · ` : '';
      const homeBadge = featuredOnHome ? ' · ★ Home Selected' : '';
      return {
        title: title || 'Untitled Work',
        subtitle: `${prefix}${category || 'Uncategorized'}${homeBadge}`,
        media,
      };
    },
  },
});
