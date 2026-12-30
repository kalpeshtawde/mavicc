import { useEffect, useState } from 'react';

const desktop = { src: '/videos/hero-16-9.mp4', poster: '/videos/hero-16-9-poster.webp' };
const mobile = { src: '/videos/hero-9-16.mp4', poster: '/videos/hero-9-16-poster.webp' };

const BRIGHTEN = { filter: 'brightness(1.35) contrast(1.05)' };

const pickSource = () => ({
  media: window.matchMedia('(max-width: 767px)').matches ? mobile : desktop,
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
});

const HeroVideo = () => {
  const [state, setState] = useState(pickSource);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setState(pickSource());

    query.addEventListener('change', sync);
    motion.addEventListener('change', sync);
    return () => {
      query.removeEventListener('change', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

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
