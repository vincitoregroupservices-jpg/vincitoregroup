import React from "react";
import Link from "next/link";
import Button from "@/components/ui/Button/Button";
import Section from "@/components/ui/Section/Section";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import projectData from "@/data/projectData";
import LocationExplorer from "./LocationExplorer";

const projects = projectData.map(
  ({ name, location, thumbnail, locationEmbed, locationLink, coordinates }) => ({
    name,
    location,
    thumbnail,
    locationEmbed,
    locationLink,
    coordinates,
  })
);

const LocationSection = ({ title, CTABtn }) => (
  <Section>
    <SectionTitle text={title} />
    <LocationExplorer projects={projects} />
    {CTABtn && (
      <Link href="/territory" className="flex justify-center mt-6">
        <Button text="Explore All Locations" />
      </Link>
    )}
  </Section>
);

export default LocationSection;
