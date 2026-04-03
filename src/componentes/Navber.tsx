"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";


function Navber() {

    
  return (
    <motion.nav
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      id="navber"
      className="flex items-center justify-between px-5 sm:px-15 py-5"
    >
      <div>
        <Image src="/image.png" alt="Logo" width={100} height={100} />
      </div>
      <ul className="hidden items-center gap-6 font-normal sm:flex">
        <li>
          <a
            href="#home"
            className="hover:text-[#ED3C6A] hover:underline hover:font-semibold transition-all duration-300"
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#tools"
            className="hover:text-[#ED3C6A] hover:underline hover:font-semibold transition-all duration-300"
          >
            About
          </a>
        </li>
        <li>
          <a
            href="#services"
            className="hover:text-[#ED3C6A] hover:underline hover:font-semibold transition-all duration-300"
          >
            Services
          </a>
        </li>
        <li>
          <a
            href="#pricing"
            className="hover:text-[#ED3C6A] hover:underline hover:font-semibold transition-all duration-300"
          >
            Pricing
          </a>
        </li>
        <li>
          <a
            href="#client-reviews"
            className="hover:text-[#ED3C6A] hover:underline hover:font-semibold transition-all duration-300"
          >
            Blog
          </a>
        </li>
        <li>
          <a
            href="#faq"
            className="hover:text-[#ED3C6A] hover:underline hover:font-semibold transition-all duration-300"
          >
            Resources
          </a>
        </li>
      </ul>
      <div>
        <button className="flex text-sm sm:text-base items-center gap-2 bg-[#ED3C6A] text-white px-3 sm:px-6 py-2 sm:py-3 rounded-md font-semibold">
          Schedule A Meeting
          <Image src="/arrow.png" alt="Arrow Right" width={10} height={10} />
        </button>
      </div>
    </motion.nav>
  );
}
export default Navber;
