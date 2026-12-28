import React from "react";
import Button from "../ui/Button/Button";
import Link from "next/link";
import Image from "next/image";
import Section from "../ui/Section/Section";

const LocationCTA = ({ project }) => {
  return (
    <div
      className="relative flex flex-col gap-5 items-center justify-center text-center overflow-hidden py-20 mt-10"
    >
      <Image
        src={project.thumbnail2}
        fill
        sizes="100vw"
        quality={60}
        className="object-cover"
        alt=""
      />
      <div className="absolute inset-0 bg-black opacity-80"></div>
      <Section className="items-center justify-center">
        <Image
          src={"/icons/location3.svg"}
          height={500}
          width={500}
          className="h-10 w-auto  z-1"
          alt="Location Icon"
        />
        <h2 className="text-2xl md:text-3xl z-2 text-white md:max-w-[60%]">
          {project.location}
        </h2>
        <Link href={project.locationLink} target="_blank">
          <Button text="Get Google Location" />
        </Link>
      </Section>
    </div>
  );
};

export default LocationCTA;
