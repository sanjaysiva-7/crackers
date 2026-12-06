import { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/business';

export function usePageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${BUSINESS_CONFIG.brandName}`
      : `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.tagline}`;
    document.title = fullTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
}

