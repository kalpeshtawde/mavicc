import { useEffect, useRef, useState } from 'react';

const landscape = { src: '/videos/hero-16-9.mp4', poster: '/videos/hero-16-9-poster.webp' };
const portrait = { src: '/videos/hero-9-16.mp4', poster: '/videos/hero-9-16-poster.webp' };

const BRIGHTEN = { filter: 'brightness(1.35) contrast(1.05)' };

const pickSource = () => ({
  media: window.matchMedia('(orientation: portrait)').matches ? portrait : landscape,
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
});

const HeroVideo = () => {
  const [state, setState] = useState(pickSource);
  const videoRef = useRef(null);

  useEffect(() => {
    const orientation = window.matchMedia('(orientation: portrait)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setState(pickSource());

    orientation.addEventListener('change', sync);
    motion.addEventListener('change', sync);
    return () => {
      orientation.removeEventListener('change', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

  // iPadOS only autoplays when muted is set on the element itself, and it pauses
  // playback when the tab is backgrounded, so re-assert both on each wake.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const resume = () => {
      if (document.hidden) return;
      el.muted = true;
      el.defaultMuted = true;
      const attempt = el.play();
      if (attempt) attempt.catch(() => {});
    };

    resume();
    el.addEventListener('canplay', resume);
    document.addEventListener('visibilitychange', resume);
    return () => {
      el.removeEventListener('canplay', resume);
      document.removeEventListener('visibilitychange', resume);
    };
  }, [state.media.src, state.reducedMotion]);

  if (state.reducedMotion) {
    return (
      <img
        src={state.media.poster}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={BRIGHTEN}
      />
    );
  }

  return (
    <video
      key={state.media.src}
      ref={videoRef}
      src={state.media.src}
      poster={state.media.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover"
      style={BRIGHTEN}
    />
  );
};

export default HeroVideo;
