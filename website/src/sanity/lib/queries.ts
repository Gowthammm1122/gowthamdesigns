import { defineQuery } from 'next-sanity';

const WORK_PROJECTION = `{
  _id,
  "slug": slug.current,
  order,
  featuredOnHome,
  title,
  client,
  year,
  category,
  role,
  timeline,
  summary,
  galleryText,
  liveUrl,
  homeImage {
    ...,
    asset->{
      _id,
      url
    }
  },
  coverImage {
    ...,
    asset->{
      _id,
      url
    }
  },
  "videoUrl": coalesce(walkthroughVideo.asset->url, videoUrl),
  gallery[] {
    ...,
    _type,
    alt,
    asset->{
      _id,
      url
    },
    image {
      ...,
      asset->{
        _id,
        url
      }
    }
  },
  deliverables,
  metrics[] {
    value,
    label
  }
}`;

export const WORKS_QUERY = defineQuery(
  `*[_type == "work" && defined(slug.current)] | order(coalesce(order, 999) asc, year desc, _createdAt desc) ${WORK_PROJECTION}`,
);

export const FEATURED_WORKS_QUERY = defineQuery(
  `*[_type == "work" && defined(slug.current) && featuredOnHome == true] | order(coalesce(order, 999) asc, year desc, _createdAt desc) ${WORK_PROJECTION}`,
);

export const WORK_SLUGS_QUERY = defineQuery(
  `*[_type == "work" && defined(slug.current)] | order(coalesce(order, 999) asc) { "slug": slug.current }`,
);

export const WORK_BY_SLUG_QUERY = defineQuery(
  `*[_type == "work" && slug.current == $slug][0] ${WORK_PROJECTION}`,
);
