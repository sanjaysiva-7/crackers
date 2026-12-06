import { useState } from 'react';
import { assetUrl } from '../../utils/assetUrl';

export default function OptimizedImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  eager = false,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#11111B] ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#161624] via-[#11111B] to-[#1D1522]"
        />
      )}
      <img
        src={assetUrl(src)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}

