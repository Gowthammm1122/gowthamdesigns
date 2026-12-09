import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { apiVersion, dataset, projectId } from './src/sanity/env';
import { schema } from './src/sanity/schemaTypes';

export default defineConfig({
  basePath: '/studio',
  projectId: projectId || 'missing-project-id',
  dataset,
  title: 'Gowtham Portfolio CMS',
  schema,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Portfolio Content')
          .items([
            S.listItem()
              .title('All Works')
              .schemaType('work')
              .child(
                S.documentTypeList('work')
                  .title('All Works')
                  .defaultOrdering([
                    { field: 'order', direction: 'asc' },
                    { field: 'year', direction: 'desc' },
                  ]),
              ),
            S.listItem()
              .title('Home Page Selected Works')
              .schemaType('work')
              .child(
                S.documentList()
                  .title('Home Page Selected Works')
                  .filter('_type == "work" && featuredOnHome == true')
                  .defaultOrdering([
                    { field: 'homeOrder', direction: 'asc' },
                    { field: 'order', direction: 'asc' },
                  ]),
              ),
          ]),
    }),
  ],
  api: {
    apiVersion,
  },
});
