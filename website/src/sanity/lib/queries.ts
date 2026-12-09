import { defineQuery } from 'next-sanity';

const WORK_PROJECTION = `{
  _id,
  "slug": slug.current,
  index,
  order,
  featuredOnHome,
  homeOrder,
  title,
  client,
  year,
  category,
  role,
  timeline,
  summary,
  galleryText,
  linkLabel,
  liveUrl,
  homeImage {
    ...,
    asset->{
      _id,
      url,
      metadata {
        lqip,
        dimensions
      }
    }
  },
  homeImageUrl,
  coverImage {
    ...,
    asset->{
      _id,
      url,
      metadata {
        lqip,
        dimensions
      }
    }
  },
  coverImageUrl,
  alt,
  "videoUrl": coalesce(walkthroughVideo.asset->url, videoUrl),
  gallery[] {
    layout,
    alt,
    imageUrl,
    image {
      ...,
      asset->{
        _id,
        url,
        metadata {
          lqip,
          dimensions
        }
      }
    }
  },
  deliverables,
  metrics[] {
    value,
    label
  },
  challenge,
  approach,
  highlights[] {
    heading,
    detail
  }
}`;

export const WORKS_QUERY = defineQuery(
  `*[_type == "work" && defined(slug.current)] | order(coalesce(order, 999) asc, year desc, _createdAt desc) ${WORK_PROJECTION}`,
);

export const FEATURED_WORKS_QUERY = defineQuery(
  `*[_type == "work" && defined(slug.current) && featuredOnHome == true] | order(coalesce(homeOrder, order, 999) asc, year desc, _createdAt desc) ${WORK_PROJECTION}`,
);

export const WORK_SLUGS_QUERY = defineQuery(
  `*[_type == "work" && defined(slug.current)] | order(coalesce(order, 999) asc) { "slug": slug.current }`,
);

export const WORK_BY_SLUG_QUERY = defineQuery(
  `*[_type == "work" && slug.current == $slug][0] ${WORK_PROJECTION}`,
);
