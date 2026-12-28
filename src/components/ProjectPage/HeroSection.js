"use client";
import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button/Button";
import Section from "../ui/Section/Section";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { useState } from "react";

export default function HeroSection({ project }) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleShare = () => {
    // Ensure this runs only on client side
    if (typeof window !== "undefined") {
      const shareData = {
        title: project.name || "Check out this project!",
        text:
          project.tagline?.description ||
          "Take a look at this amazing project!",
        url: window.location.href,
      };

      // ✅ Check if Web Share API is supported
      if (navigator.share) {
        navigator
          .share(shareData)
          .then(() => console.log("✅ Shared successfully!"))
          .catch((err) => console.error("❌ Error sharing:", err));
      } else {
        // ✅ Fallback for desktop browsers
        navigator.clipboard
          .writeText(shareData.url)
          .then(() => alert("📋 Link copied to clipboard!"))
          .catch((err) => {
            console.error("❌ Failed to copy URL:", err);
            alert("Something went wrong while copying the link.");
          });
      }
    }
  };

  return (
    <>
      <section
        className="relative h-[80vh] md:h-[80vh] flex items-center justify-center pt-20 overflow-hidden bg-black-1"
      >
        <Image
          src={project.thumbnail}
          fill
          sizes="100vw"
          quality={60}
          priority
          className="object-cover"
          alt={`${project.name} elevation, ${project.locationSummary}, Ahmedabad`}
        />
        {/* Overlay */}
        <div className="w-full absolute inset-0 bg-black opacity-75"></div>
        <div className="absolute bottom-5 right-5">
          <div onClick={handleShare}>
            <Button text="Share" />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex-col flex md:flex-row md:justify-center md:items-center gap-5 md:gap-10 px-10">
          <div className="flex flex-col gap-3">
            <h1
              className="hero-rise text-gold text-4xl md:text-5xl font-medium"
            >
              {project.name}
            </h1>

            <p className="hero-rise flex gap-1 text-white">
              <Image
                src={"/icons/location2.svg"}
                height={500}
                width={500}
                className="h-5 w-auto"
                alt="Location Icon"
              />{" "}
              <Link href={project.locationLink} target="_blank">{project.locationSummary}</Link> | {project.status}
            </p>

            <p className="hero-rise flex gap-2" style={{ animationDelay: "0.1s" }}>
              {project.interest.map((ele, index) => (
                <span
                  className="bg-gold-light text-black-2 px-3 py-1 rounded-sm text-sm font-medium"
                  key={index}
                >
                  {ele}
                </span>
              ))}
            </p>
          </div>

          <span className="md:h-[100px] md:w-[1px] h-[1px] w-[100px] bg-gold-lighter" />

          <div className="hero-rise flex flex-col gap-3" style={{ animationDelay: "0.15s" }}>
            {project.typeSummary.map((ele, index) => (
              <p
                key={index}
                className="text-white text-xl md:text-2xl text-left"
              >
                {ele}
              </p>
            ))}

            {project.contact.length > 1 ? (
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger>
                  <Button text={"Enquire Now"} />
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-background">
                  <DialogHeader>
                    <DialogTitle>Enquire Now</DialogTitle>
                    <DialogDescription className="mb-4 text-muted-foreground">
                      Select a contact number below to contact us.
                    </DialogDescription>
                    {project.contact.map((ele, index) => (
                      <Link
                        href={`tel:${ele}`}
                        className="text-xl underline cursor-pointer flex gap-3 items-center"
                        key={index}
                        onClick={() => {
                          setDialogOpen(false);
                        }}
                      >
                        <Image
                          src={"/icons/Call.svg"}
                          height={300}
                          width={300}
                          className="h-4 w-auto"
                          alt=""
                        />
                        {ele}
                      </Link>
                    ))}
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            ) : (
              <Link href={`tel:${project.contact[0]}`}>
                <Button className={"mt-3"} text="Enquire Now" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <Section className="gap-3 items-center justify-center mt-15">
        <h2 className="text-4xl w-[80vw] md:w-[30vw] text-center">
          {project.tagline.heading}
        </h2>
        <span className="h-[2px] w-[100px] bg-gold rounded-full" />
        <p className="text-2xl text-center md:w-[40vw]">
          {project.tagline.description}
        </p>
      </Section>
    </>
  );
}
