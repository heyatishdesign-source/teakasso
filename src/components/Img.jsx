import React from 'react';
import { IMG_DIR } from '../data/catalog';

/**
 * Responsive photo. The browser picks 480, 960 or 1600 px wide depending on
 * the slot and screen density, so photos stay sharp without slowing phones down.
 */
export default function Img({ name, alt = '', sizes = '25vw', eager = false, max = 1600, ...rest }) {
  const widths = [480, 960, 1600].filter((w) => w <= max);
  return (
    <img
      src={`${IMG_DIR}/${name}-960.webp`}
      srcSet={widths.map((w) => `${IMG_DIR}/${name}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...rest}
    />
  );
}
