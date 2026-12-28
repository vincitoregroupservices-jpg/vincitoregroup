"use client";
import React, { useRef } from "react";
import Image from "next/image";
import Section from "../ui/Section/Section";
import SectionTitle from "../ui/SectionTitle/SectionTitle";
import localFont from "next/font/local";
import styles from "./Amenities.module.css";

// Holds only the icons used in data/projectData.js (the full font is 1 MB).
// After adding a new icon name there, download a fresh copy from:
// https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&icon_names=<all names, a-z, comma separated>
const amenityIcons = localFont({
  src: "../../fonts/amenity-icons.woff2",
  display: "block",
  preload: false,
});

const Amenities = ({ project }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      <SectionTitle text={`World-Class Amenities at ${project.name}`} />

      <div className="relative mt-10 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
        <div ref={scrollRef} className={styles.amenitiesCarousel}>
          {project.amenities.map((item, index) => (
            <div key={index} className={styles.amenityCard}>
              <div className="h-14 w-14 md:h-20 md:w-20 rounded-full flex items-center justify-center bg-gold">
                <span
                  aria-hidden="true"
                  className={`${amenityIcons.className} text-3xl leading-none whitespace-nowrap text-[#111]`}
                  style={{ fontFeatureSettings: '"liga"' }}
                >
                  {item.icon}
                </span>
              </div>
              <p className="mt-2 text-xs md:text-lg font-medium">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Amenities;
