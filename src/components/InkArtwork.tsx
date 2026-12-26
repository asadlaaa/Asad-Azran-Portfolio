import { memo } from 'react';
import { publicAsset } from '../publicAsset';

/** A softly faded, anti-aliased still from the offline fluid render. */
function InkArtwork() {
  return <img className="ink-artwork raster-ink" src={publicAsset('media/ink-flow-still-v3.webp')}
    alt="" aria-hidden="true" width={1440} height={2160} decoding="async" />;
}

export default memo(InkArtwork);

