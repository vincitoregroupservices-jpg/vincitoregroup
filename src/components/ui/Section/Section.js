"use client";
import React, { useEffect, useRef } from "react";

// Fades the section's children in once, when it first scrolls into view.
// Content already on screen is left alone, so nothing flashes on load.
const Section = ({ children, id, label, className = "" }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (
      el.parentElement.closest("[data-reveal]") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      el.getBoundingClientRect().top < window.innerHeight
    ) {
      return;
    }

    el.classList.add("reveal");
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.classList.add("reveal-in");
        timer = setTimeout(() => el.classList.remove("reveal", "reveal-in"), 1200);
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      el.classList.remove("reveal", "reveal-in");
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={label}
      data-reveal
      className={`flex flex-col gap-5 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 ${className}`}
    >
      {children}
    </section>
  );
};

export default Section;
