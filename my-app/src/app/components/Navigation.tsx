"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";

export default function Navigation({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full shadow-md px-6 py-3  text-textColor font-stretch-100%">
      <div className="flex items-center justify-between">
        {/* LEFT — Logo */}
        <div>
          {/* LEFT — Logo */}
          <Link href="/" aria-label="Home">
            <div className="w-20 h-20 flex items-center justify-center overflow-hidden">
              <Image
                src="/logo.png"
                alt="KK Photography Logo"
                width={100}
                height={100}
                className="w-full h-full object-contain scale-[1.8]"
                priority
              />
            </div>
          </Link>
        </div>

        {/* RIGHT SIDE (desktop) */}
        <div className="hidden md:flex items-center gap-10 ml-auto">
          <ul className="flex gap-8 text-xl tracking-widest">
            <li>
              <Link href="#hero">Home</Link>
            </li>
            <li>
              <Link href="#about">About</Link>
            </li>
            <li>
              <Link href="#portfolio">Portfolio</Link>
            </li>
            <li>
              <Link href="#services">Services</Link>
            </li>
            <li>
              <Link href="#contact">Contact</Link>
            </li>
          </ul>

          {children}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 ml-auto"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-lg tracking-wide">
          <Link
            className="border-t"
            href="#hero"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link
            className="border-t"
            href="#about"
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <Link
            className="border-t"
            href="#portfolio"
            onClick={() => setOpen(false)}
          >
            Portfolio
          </Link>
          <Link
            className="border-t"
            href="#services"
            onClick={() => setOpen(false)}
          >
            Services
          </Link>
          <Link
            className="border-t"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
          <div className="pt-2 border-t">{children}</div>
        </div>
      )}
    </nav>
  );
}
