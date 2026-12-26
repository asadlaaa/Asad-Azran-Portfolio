import { memo, useEffect, useRef } from 'react';
import { publicAsset } from '../publicAsset';

/** A pre-rendered local H.264 loop; no fluid shapes are animated in the browser. */
function LiquidBackdrop() {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = host.current;
    const video = player.current;
    if (!element || !video || typeof IntersectionObserver !== 'function') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const smallScreen = window.matchMedia('(max-width: 760px)');
    let visible = false;
    let scrolling = false;
    let idleTimer = 0;
    let disposed = false;

    const update = () => {
      const play = visible && !scrolling && !document.hidden && !reducedMotion.matches;
      element.dataset.motion = play ? 'playing' : 'still';
      if (play) {
        const source = publicAsset(smallScreen.matches
          ? 'media/ink-flow-mobile-v3.mp4'
          : 'media/ink-flow-desktop-v3.mp4');
        if (video.getAttribute('src') !== source || element.dataset.failed === 'true') {
          delete element.dataset.failed;
          video.src = source;
          video.load();
        }
        void video.play().catch(() => { /* The poster remains available if playback is blocked. */ });
      } else video.pause();
    };
    const onScroll = () => {
      if (!visible) return;
      if (!scrolling) { scrolling = true; update(); }
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (!disposed) { scrolling = false; update(); }
      }, 180);
    };
    const onError = () => { element.dataset.failed = 'true'; };
    const onReady = () => { delete element.dataset.failed; };
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      update();
    }, { rootMargin: '100px' });
    observer.observe(element);
    reducedMotion.addEventListener('change', update);
    smallScreen.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    window.addEventListener('scroll', onScroll, { passive: true });
    video.addEventListener('error', onError);
    video.addEventListener('loadeddata', onReady);
    return () => {
      disposed = true;
      window.clearTimeout(idleTimer);
      observer.disconnect();
      reducedMotion.removeEventListener('change', update);
      smallScreen.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      window.removeEventListener('scroll', onScroll);
      video.removeEventListener('error', onError);
      video.removeEventListener('loadeddata', onReady);
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, []);

  return (
    <div ref={host} className="liquid-backdrop liquid-video" aria-hidden="true" data-renderer="video">
      <video ref={player} muted loop playsInline preload="none" poster={publicAsset('media/ink-flow-poster-v3.webp')} tabIndex={-1} />
    </div>
  );
}

export default memo(LiquidBackdrop);

