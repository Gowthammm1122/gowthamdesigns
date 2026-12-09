import HomePage from "@/components/home-page";
import { getFeaturedGalleryPhotos } from "@/sanity/lib/fetchWorks";

export default async function Home() {
  const featuredPhotos = await getFeaturedGalleryPhotos();
  return <HomePage featuredPhotos={featuredPhotos} />;
}
