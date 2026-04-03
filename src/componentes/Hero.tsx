"use client";
import React from "react";
import Image from "next/image";
import { motion, type Variants } from "motion/react";



interface FloatingIcon {
  id: string;
  src: string;
  alt: string;
  position: string;
  rotate: string;
}

interface ScatterDot {
  top: string;
  left: string;
  colorClass: string;
  size: string;
  delay: number;
}


const FLOATING_ICONS: FloatingIcon[] = [
  {
    id: "airbnb",
    src: "/airbnb.png",
    alt: "Airbnb",
    position:
      "top-[8%] left-[4%] sm:top-[10%] sm:left-[5%] md:top-[15%] md:left-[8%] lg:left-[12%]",
    rotate: "-rotate-12 md:-rotate-[28deg]",
  },
  {
    id: "booking",
    src: "/booking.png",
    alt: "Booking.com",
    position:
      "top-[10%] right-[4%] sm:top-[14%] sm:right-[6%] md:top-[20%] md:right-[10%] lg:right-[15%]",
    rotate: "rotate-12 md:rotate-[28deg]",
  },
  {
    id: "vrbo",
    src: "/vrbo.png",
    alt: "VRBO",
    position:
      "bottom-[12%] left-[4%] sm:bottom-[15%] sm:left-[6%] md:bottom-[25%] md:left-[12%] lg:left-[18%]",
    rotate: "-rotate-12 md:-rotate-[20deg]",
  },
  {
    id: "tripadvisor",
    src: "/tripadvisor.png",
    alt: "Tripadvisor",
    position:
      "bottom-[10%] right-[4%] sm:bottom-[12%] sm:right-[5%] md:bottom-[18%] md:right-[10%] lg:right-[12%]",
    rotate: "rotate-12 md:rotate-[32deg]",
  },
];


const SCATTER_DOTS: ScatterDot[] = [
  {
    top: "15%",
    left: "8%",
    colorClass: "bg-indigo-500",
    size: "w-2 h-2 sm:w-2.5 sm:h-2.5",
    delay: 0,
  },
  {
    top: "28%",
    left: "90%",
    colorClass: "bg-yellow-400",
    size: "w-1.5 h-1.5 sm:w-2 sm:h-2",
    delay: 0.4,
  },
  {
    top: "52%",
    left: "10%",
    colorClass: "bg-rose-500",
    size: "w-2 h-2 sm:w-2.5 sm:h-2.5",
    delay: 0.8,
  },
  {
    top: "68%",
    left: "92%",
    colorClass: "bg-blue-400",
    size: "w-1.5 h-1.5 sm:w-2 sm:h-2",
    delay: 1.2,
  },
  {
    top: "85%",
    left: "15%",
    colorClass: "bg-yellow-500",
    size: "w-1.5 h-1.5 sm:w-2 sm:h-2",
    delay: 0.6,
  },
  {
    top: "12%",
    left: "50%",
    colorClass: "bg-emerald-400",
    size: "w-2 h-2 sm:w-2.5 sm:h-2.5",
    delay: 0.2,
  },
  {
    top: "88%",
    left: "54%",
    colorClass: "bg-cyan-400",
    size: "w-1.5 h-1.5 sm:w-2 sm:h-2",
    delay: 1,
  },
  {
    top: "75%",
    left: "95%",
    colorClass: "bg-slate-700",
    size: "w-1 h-1 sm:w-1.5 sm:h-1.5",
    delay: 1.4,
  },
];


const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
  }),
};


export default function HeroSection() {

  
  return (
    <section
      className="relative min-h-[60dvh] sm:min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#fafafa] px-4 sm:px-6"
      id="home"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.035) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[250px] bg-rose-400/20 blur-[100px] md:blur-[120px] rounded-full pointer-events-none" />
      {SCATTER_DOTS.map((d, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={`pointer-events-none absolute rounded-full ${d.colorClass} ${d.size}`}
          style={{ top: d.top, left: d.left }}
          animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            delay: d.delay,
          }}
        />
      ))}
      <div className="absolute inset-0 z-0 mx-auto w-full max-w-[1200px] pointer-events-none">
        {FLOATING_ICONS.map((ic, i) => (
          <motion.div
            key={ic.id}
            className={`absolute w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-20 lg:h-20 flex items-center justify-center pointer-events-auto opacity-80 md:opacity-100 ${ic.position} ${ic.rotate}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, y: [0, -10, 0] }}
            transition={{
              scale: {
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.15 + i * 0.1,
              },
              opacity: { duration: 0.5, delay: 0.15 + i * 0.1 },
              y: {
                duration: 4,
                ease: "easeInOut",
                repeat: Infinity,
                delay: i * 0.4,
              },
            }}
            whileHover={{ scale: 1.1, zIndex: 20, opacity: 1 }}
            title={ic.alt}
          >
            <Image
              src={ic.src}
              alt={ic.alt}
              width={96}
              height={96}
              className="w-full h-full object-contain drop-shadow-sm md:drop-shadow-md"
            />
          </motion.div>
        ))}
      </div>
      <div className="relative z-10 w-full max-w-[700px] py-16 md:py-20 flex flex-col items-center justify-center text-center mt-8 sm:mt-0">
        <motion.h1
          className="text-[clamp(1.75rem,5vw,3.2rem)] md:text-[3.5rem] font-bold text-gray-950 mb-3 sm:mb-4"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          style={{ letterSpacing: "-0.02em", lineHeight: "1.15" }}
        >
          Airbnb Assistants For
          <br className="hidden sm:block" />
          <span className="sm:hidden"> </span>
          <span className="font-semibold md:text-[3rem]">
            Property Management
          </span>
        </motion.h1>
        <motion.p
          className="mt-2 text-[0.85rem] sm:text-[0.95rem] md:text-base leading-relaxed max-w-[90%] sm:max-w-[620px]"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.{" "}
        </motion.p>
        <motion.div
          className="mt-8 flex flex-col items-center gap-4"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.32}
        >
          <motion.button
            className="flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-[#e8335a] hover:bg-[#d6264d] text-white text-[0.85rem] font-semibold tracking-wide border-none cursor-pointer shadow-md transition-colors w-auto"
            whileTap={{ scale: 0.97 }}
          >
            Schedule A Meeting
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              width={14}
              height={14}
              className="opacity-90"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </motion.button>
          <motion.a
            href="#pricing"
            className="text-[0.7rem] font-semibold hover:text-gray-900 tracking-widest underline underline-offset-4 cursor-pointer transition-colors"
          >
            See Pricing
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
