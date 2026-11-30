export interface DiagonalGalleryPhoto {
  title: string;
  text: string;
  image: string;
  alt: string;
}

export interface DiagonalGalleryProps {
  id?: string;
  className?: string;
  step?: number;
  duration?: number;
  thumb?: number;
  headlineTop?: string;
  headlineBottom?: string;
  photos?: DiagonalGalleryPhoto[];
}

export interface DiagonalGalleryHandle {
  refresh: () => void;
  kill: () => void;
}

declare const DiagonalGallery: import('react').ForwardRefExoticComponent<
  DiagonalGalleryProps & import('react').RefAttributes<DiagonalGalleryHandle>
>;

export default DiagonalGallery;
