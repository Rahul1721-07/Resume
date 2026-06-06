import { useState } from 'react';

const ImageWithSkeleton = ({ src, alt, className }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="image-skeleton-wrapper">
      {!loaded && <div className="skeleton-pulse"></div>}
      <img
        src={src}
        alt={alt}
        className={`${className} ${loaded ? 'image-visible' : 'image-hidden'}`}
        onLoad={() => setLoaded(true)}
        loading="lazy"
      />
    </div>
  );
};

export default ImageWithSkeleton;
