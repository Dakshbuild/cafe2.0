import React, { useEffect } from 'react';

/**
 * Normal system cursor enabled.
 */
export default function CustomCursor() {
  useEffect(() => {
    document.documentElement.classList.remove('has-custom-cursor');
  }, []);

  return null;
}
