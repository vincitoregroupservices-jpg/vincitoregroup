"use client";
import { useEffect, useRef, useState } from "react";

// Google Maps is heavy, so it only loads as the visitor scrolls towards it
const LazyMap = ({ src, title }) => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setNear(true);
      },
      { rootMargin: "400px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full h-[400px]">
      {near && (
        <iframe
          src={src}
          title={title}
          className="w-full h-full"
          style={{ border: 0 }}
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
};

export default LazyMap;
