"use client";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button/Button";
import Image from "next/image";
import Link from "next/link";
import { menuItems } from "@/data/menuItems";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Only re-renders when the page crosses the threshold, not on every scroll event
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 flex items-center px-10 py-4 md:px-20 md:py-6 justify-between transition-colors duration-500 ${
        scrolled ? "bg-black-1" : "bg-transparent"
      }`}
    >
      <span
        className={`h-[0.5px] w-[90%] bg-gold absolute bottom-[-1px] left-1/2 -translate-x-1/2 transition-opacity duration-500 ${
          scrolled ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Hamburger */}
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="flex flex-col gap-2 md:gap-3 md:w-[40%] z-50 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* ------------------------ */}

        {/* Top Line */}
        <span
          className={`h-0.5 rounded-2xl bg-gold transition-all duration-300 w-6 md:w-8 origin-top-left
            ${
              isOpen ? "rotate-45 -translate-y-[7px] md:-translate-y-[9px]" : ""
            }`}
        ></span>

        {/* Bottom Line */}
        <span
          className={`h-0.5 rounded-2xl bg-gold transition-all duration-300 w-6 md:w-8 origin-top-left
            ${isOpen ? "-rotate-45" : ""}`}
        ></span>
      </button>

      {/* Logo */}
      <div className="md:w-[20%] flex items-center justify-center cursor-pointer">
        <Link href={"/"}>
          <Image
            src="/vincitore-logo.png"
            alt="Vincitore Logo"
            width={160}
            height={77}
            className={styles.logo}
            priority
          />
        </Link>
      </div>

      {/* Call Button (Mobile) */}
      <div className="flex md:w-[40%] md:hidden items-center justify-end">
        <Link href={"tel:+919512808909"}>
          <Image
            src={"/icons/Call.svg"}
            width={24}
            height={24}
            alt="Call Vincitore Group"
            className="h-6 w-auto"
            priority
          />
        </Link>
      </div>

      {/* Call Button (Desktop) */}
      <div className="hidden md:w-[40%] md:flex items-center justify-end">
        <Link href={"tel:+919512808909"}>
          <Button text={"Enquire Now"} />
        </Link>
      </div>

      {/* Sidebar Menu */}
      <div
        className={`h-screen w-screen bg-[#13262E] absolute top-0 left-0 transition-[translate,visibility] duration-500 ease-in-out ${
          isOpen ? "translate-x-0 visible menu-open" : "-translate-x-full invisible"
        } flex items-center`}
      >
        {/* Dynamic Menu Items */}
        <div
          className="flex flex-col gap-8 px-10 md:px-20 text-white"
        >
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.path}
              onClick={() => setIsOpen(false)}
              style={{ "--menu-delay": `${0.25 + index * 0.08}s` }}
              className="menu-item hover:text-gold text-3xl"
            >
              {item.label}
            </Link>
          ))}

          {/* Enquiry Button */}
          <Link
            href={"tel:+919512808909"}
            style={{ "--menu-delay": "0.75s" }}
            className="menu-item"
          >
            <Button text={"Enquiry Now"} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
