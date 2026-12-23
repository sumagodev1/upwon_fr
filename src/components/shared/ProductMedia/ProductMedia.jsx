import { useProductMedia } from '../../../lib/productMedia.js';
import ProductVideos from './ProductVideos.jsx';
import ProductGallery from './ProductGallery.jsx';

/**
 * The videos and images sections of a product page. Both are written in the
 * admin (Products > a page > Video Gallery / Image Gallery), and each renders
 * nothing while it is hidden there or has nothing to show.
 */
export default function ProductMedia({ slug }) {
  const { videos, images } = useProductMedia(slug);
  return (
    <>
      {videos && <ProductVideos key={`videos-${slug}`} section={videos} />}
      {images && <ProductGallery key={`images-${slug}`} section={images} />}
    </>
  );
}
