"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

function subscribeViewport(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getViewportSnapshot(): "desktop" | "mobile" {
  if (typeof window === "undefined") return "desktop";
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches ? "desktop" : "mobile";
}

function getServerViewportSnapshot(): null {
  return null;
}

export function HeroVideoPlayer() {
  const prefersReduced = useReducedMotion();
  const viewport = useSyncExternalStore(
    subscribeViewport,
    getViewportSnapshot,
    getServerViewportSnapshot
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const [readySrc, setReadySrc] = useState<string | null>(null);
  const [userPaused, setUserPaused] = useState(false);

  const isPlaying = !prefersReduced && !userPaused;
  const videoSrc =
    viewport === "desktop"
      ? "/videos/hero-desktop.mp4"
      : viewport === "mobile"
        ? "/videos/hero-mobile.mp4"
        : null;
  const videoReady = Boolean(videoSrc && readySrc === videoSrc);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    if (isPlaying) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may be blocked by browser battery-saver settings; poster remains visible
        });
      }
    } else {
      video.pause();
    }
  }, [isPlaying, videoSrc]);

  const togglePlayback = () => {
    setUserPaused((prev) => !prev);
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#244B35]">
      {/* Instant SSR Poster Fallback so above-the-fold LCP renders immediately */}
      <Image
        src="/images/450-8.jpg"
        alt="Students performing during a Vital India community programme"
        fill
        priority
        sizes="100vw"
        className="object-cover object-top"
      />

      {/* Responsive Single-Source Video (9:16 mobile / 16:9 desktop) */}
      {videoSrc && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          autoPlay={isPlaying}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onLoadedData={() => setReadySrc(videoSrc)}
          onCanPlay={() => setReadySrc(videoSrc)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Editorial Forest-Green Scrims ensuring face visibility + high-contrast text */}
      {/* Mobile: bottom-up gradient keeps upper 55% of 9:16 portrait video clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B3A29]/95 via-[#244B35]/60 to-[#244B35]/15 md:hidden"
      />
      {/* Desktop: directional left-to-right + subtle bottom scrim keeps right side of 16:9 video clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#1A3827]/92 via-[#244B35]/65 to-[#244B35]/15 md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#1A3827]/55 via-transparent to-transparent md:block"
      />

      {/* Accessible Motion Control */}
      {videoSrc && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
          title={isPlaying ? "Pause video" : "Play video"}
          className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F4E9]/40 bg-[#244B35]/75 text-[#F7F4E9] backdrop-blur-xs transition-colors hover:bg-[#244B35] md:bottom-6 md:right-6 md:top-auto"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
