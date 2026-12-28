"use client";
import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const ProjectsMap = dynamic(() => import("./ProjectsMap"), {
  ssr: false,
  loading: () => <MapPlaceholder />,
});

const MapPlaceholder = () => (
  <p className="m-auto text-center text-gray-600">Loading map...</p>
);

const LocationExplorer = ({ projects }) => {
  const mapRef = useRef(null);
  const [mapNeeded, setMapNeeded] = useState(false);
  const [selected, setSelected] = useState(null);

  // The map library and tiles only download when the map is about to be seen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setMapNeeded(true);
      },
      { rootMargin: "300px" }
    );
    observer.observe(mapRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch">
      {/* Left side: Locations list */}
      <div className="flex flex-col gap-4 w-full md:w-1/2 h-[500px] overflow-y-auto pr-2 snap-y relative">
        {projects.map((project) => (
          <button
            type="button"
            key={project.name}
            onClick={() => setSelected(project)}
            className="flex gap-5 bg-gold-lighter p-3.5 rounded-lg cursor-pointer snap-start text-left"
          >
            <Image
              src={project.thumbnail}
              alt={project.name}
              height={80}
              width={80}
              className="h-[80px] w-[80px] object-cover rounded-md shrink-0"
            />
            <span className="flex flex-col text-black-2">
              <span className="text-xl font-semibold">{project.name}</span>
              <span className="text-sm text-gray-700 leading-snug">
                {project.location}
              </span>
            </span>
          </button>
        ))}
        <div className="sticky bottom-2 z-10 flex justify-center pointer-events-none">
          <div className="p-2 rotate-90 rounded-full bg-gold-light flex items-center justify-center shadow-md">
            <Image
              src="/icons/arrow.svg"
              width={24}
              height={24}
              alt=""
              className="h-6 w-auto"
            />
          </div>
        </div>
      </div>

      {/* Right side: all projects, or the one that was picked */}
      <div
        ref={mapRef}
        className="w-full md:w-1/2 h-[500px] flex border border-gold-dark rounded-lg flex-col"
      >
        {selected ? (
          <iframe
            src={selected.locationEmbed}
            title={`Map of ${selected.name}`}
            className="w-full rounded-lg flex-1"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        ) : mapNeeded ? (
          <ProjectsMap projects={projects} />
        ) : (
          <MapPlaceholder />
        )}
      </div>
    </div>
  );
};

export default LocationExplorer;
