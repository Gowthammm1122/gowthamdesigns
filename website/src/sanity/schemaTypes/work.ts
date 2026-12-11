import { defineArrayMember, defineField, defineType } from 'sanity';

export const workType = defineType({
  name: 'work',
  title: 'Project',
  type: 'document',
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
      title: 'Year (Newest First)',
      name: 'yearDesc',
      by: [{ field: 'year', direction: 'desc' }],
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Optional number (1, 2, 3...) to control sort order.',
    }),
    defineField({
      name: 'featuredOnHome',
      title: 'Show in Home Page Selected Works',
      type: 'boolean',
      description: 'Turn on to feature this project on the home page.',
      initialValue: false,
    }),
    defineField({
      name: 'homeImage',
      title: 'Home Page Cover Image (3:4 Portrait)',
      type: 'image',
      options: { hotspot: true },
      description:
        'Upload a 3:4 portrait image (e.g. 900×1200) for the Home Page Selected Works gallery.',
      hidden: ({ document }) => !document?.featuredOnHome,
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as { featuredOnHome?: boolean } | undefined;
          if (doc?.featuredOnHome && !value) {
            return 'Please upload a 3:4 portrait image for the home page.';
          }
          return true;
        }),
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'galleryText',
      title: 'Home Page Caption',
      type: 'string',
      description: 'Short 1-line description shown on the home page.',
      hidden: ({ document }) => !document?.featuredOnHome,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image (Landscape)',
      type: 'image',
      options: { hotspot: true },
      description: 'Used on the Works grid and detail page walkthrough.',
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'walkthroughVideo',
      title: 'Walkthrough Video (Optional)',
      type: 'file',
      options: {
        accept: 'video/*',
      },
      description: 'Upload an MP4 or WebM video for the detail page player.',
    }),
    defineField({
      name: 'gallery',
      title: 'Project Screenshots',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          title: 'Screenshot',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Caption / Alt Text',
              type: 'string',
            }),
          ],
        }),
        defineArrayMember({
          type: 'object',
          name: 'galleryShot',
          title: 'Screenshot (Existing Format)',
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
              name: 'alt',
              title: 'Caption / Alt Text',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              title: 'alt',
              media: 'image',
            },
            prepare({ title, media }) {
              return {
                title: title || 'Screenshot',
                media,
              };
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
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
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'client',
      title: 'Client Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'timeline',
      title: 'Timeline',
      type: 'string',
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live Website URL',
      type: 'url',
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'deliverables',
      title: 'Tags / Deliverables',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'metrics',
      title: 'Result Highlight (Optional)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'value',
              title: 'Value (e.g. 2.4x, 98)',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Label (e.g. Conversion lift)',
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
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      featuredOnHome: 'featuredOnHome',
      media: 'coverImage',
    },
    prepare({ title, category, featuredOnHome, media }) {
      const homeBadge = featuredOnHome ? ' · ★ Home' : '';
      return {
        title: title || 'Untitled Project',
        subtitle: `${category || 'Uncategorized'}${homeBadge}`,
        media,
      };
    },
  },
});
