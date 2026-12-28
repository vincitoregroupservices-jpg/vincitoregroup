import React from "react";
import Button from "../Button/Button";
import Link from "next/link";
import Image from "next/image";
import HeroVideo from "./HeroVideo";

const HeroSection = ({ title, decription, btnText, btnHref, image, video }) => {
  return (
    <section className="relative w-full h-[60vh] md:h-[100vh] flex items-center justify-center text-center mb-15 gap-14 pt-20 overflow-hidden bg-black-1">
      <Image
        src={image}
        fill
        sizes="100vw"
        quality={60}
        priority
        className="object-cover"
        alt=""
      />
      {video && <HeroVideo src={video} />}
      <div className="w-full absolute inset-0 bg-black opacity-80"></div>
      <div className="w-[90%] relative z-10 px-5 max-w-3xl flex flex-col gap-6">
        <h1 className="hero-rise text-4xl md:text-7xl font-light text-gold">
          {title.map((text, index) => (
            <span key={index} className="block">
              {text}
            </span>
          ))}
        </h1>
        <div
          className="hero-rise text-md md:text-xl text-white max-w-2xl mx-auto"
          style={{ animationDelay: "0.1s" }}
        >
          {decription.map((text, index) => (
            <div key={index}>{text}</div>
          ))}
        </div>
        {btnHref && (
          <div
            className="hero-rise flex justify-center"
            style={{ animationDelay: "0.2s" }}
          >
            <Link href={btnHref}>
              <Button text={btnText} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroSection;
