"use client";
import ProjectCard from "@/components/cards/ProjectCard/ProjectCard";
import Section from "@/components/ui/Section/Section";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import React, { useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import styles from "./OurSignatureDevelopments.module.css";
import CTASection from "@/components/ui/CTASection/CTASection";
import { projectData } from "@/lib/projectsData";

const OurSignatureDevelopments = () => {
  // Loops endlessly by repositioning the same cards, with no duplicates
  const [carouselRef, carousel] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  // Sideways trackpad swipes move one card at a time
  useEffect(() => {
    if (!carousel) return;
    const el = carousel.rootNode();
    let lastMove = 0;
    const handleWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (Math.abs(e.deltaX) < 10 || e.timeStamp - lastMove < 400) return;
      lastMove = e.timeStamp;
      if (e.deltaX > 0) carousel.scrollNext();
      else carousel.scrollPrev();
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [carousel]);

  return (
    <>
      <Section className="items-center relative">
        <SectionTitle text="Our Signature Developments" />
        <div className={styles.carousel} ref={carouselRef}>
          <div className={styles.track}>
          {projectData.map((data) => (
            <ProjectCard
              className={styles.projectCard}
              key={data.slug}
              title={data.title}
              location={data.location}
              category_title_1={data.category_title_1}
              category_price_1={data.category_price_1}
              category_size_1={data.category_size_1}
              category_title_2={data.category_title_2}
              category_price_2={data.category_price_2}
              category_size_2={data.category_size_2}
              imageUrl={data.imageUrl}
              review={data.review}
              status={data.status}
              slug={data.slug}
            />
          ))}
          </div>
        </div>
        <button
          className={`${styles.scrollBtn} ${styles.left}`}
          onClick={() => carousel?.scrollPrev()}
          aria-label="Previous project"
        >
          ←
        </button>
        <button
          className={`${styles.scrollBtn} ${styles.right}`}
          onClick={() => carousel?.scrollNext()}
          aria-label="Next project"
        >
          →
        </button>
      </Section>
      <Section className="mt-10">
        <CTASection
          title={["We don’t just construct buildings", "We craft stories."]}
          description="Every detail has intention, every intention reflects the people we build for — because purpose shapes perfection."
          btnText="Explore All Projects"
          url="/projects"
        />
      </Section>
    </>
  );
};

export default OurSignatureDevelopments;
