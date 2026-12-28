"use client";
import { useEffect, useRef, useState } from "react";

// The poster image shows first. The video is added once the page has finished
// loading, in a size that suits the screen, and pauses when scrolled away.
const HeroVideo = ({ src }) => {
  const videoRef = useRef(null);
  const [source, setSource] = useState(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.connection?.saveData
    ) {
      return;
    }
    const start = () =>
      setSource(window.innerWidth < 768 ? src.mobile : src.desktop);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [source]);

  if (!source) return null;

  return (
    <video
      ref={videoRef}
      src={source}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
        playing ? "opacity-100" : "opacity-0"
      }`}
      onPlaying={() => setPlaying(true)}
      aria-hidden="true"
      muted
      loop
      playsInline
    />
  );
};

export default HeroVideo;
