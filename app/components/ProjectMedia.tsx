"use client";

import { useEffect, useRef, useSyncExternalStore } from 'react';
import type { ProjectMedia as Media } from '../projects/data';

// "Reduce motion" preference of the visitor (false on the server).
const QUERY = '(prefers-reduced-motion: reduce)';
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);

// Demo of a project. Fixed aspect ratio so the page does not jump while loading.
// - loop: behaves like a GIF (muted, looping) and only plays while visible; with "reduce motion" it shows controls instead.
// - video: normal player with controls; nothing is downloaded until the visitor presses play.
export default function ProjectMedia({ media, name }: { media: Media; name: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!media.loop || reduced || !v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [media.loop, reduced]);

  const autoLoop = media.loop && !reduced;
  // Tall clips (phone recordings) are capped in height so they do not fill the whole screen.
  const portrait = media.height > media.width;

  return (
    <figure className="mb-12">
      <video
        ref={ref}
        src={media.src}
        poster={media.poster}
        width={media.width}
        height={media.height}
        muted={autoLoop}
        loop={media.loop}
        playsInline
        controls={!autoLoop}
        preload="none"
        aria-label={`${name} demo`}
        className={`rounded-xl border border-slate-800 bg-slate-900 h-auto ${portrait ? 'max-h-[70vh] w-auto mx-auto' : 'w-full'}`}
        style={{ aspectRatio: `${media.width} / ${media.height}` }}
      />
      {(media.caption || media.x) && (
        <figcaption className="mt-2 text-sm text-slate-500">
          {media.caption}
          {media.caption && media.x && ' '}
          {media.x && <>Launch clip, as published on{' '}
          <a href={media.x} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 underline">
            X
          </a>.</>}
        </figcaption>
      )}
    </figure>
  );
}
