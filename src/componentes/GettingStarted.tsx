"use client";
import Image from "next/image";
import { motion } from "motion/react";



type Step = {
  number: string;
  title: string;
  image: string;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Add requirements & sign up today",
    image: "/guidei1.png",
  },
  {
    number: "02",
    title: "Connect with your CSM & onboarding team",
    image: "/guidei2.png",
  },
  {
    number: "03",
    title: "Meet your STR Assistant next week",
    image: "/guidei3.png",
  },
];

export default function GettingStarted() {


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 },
    },
  };

  
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="getting-started"
      className="bg-gray-50 py-16 px-4"
    >
      <div className="text-center max-w-2xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
          Getting Started is <span className="text-[#ED3C6A]">Easy</span>
        </h2>
        <p className="text-[0.95rem] md:text-base leading-relaxed mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. quis
          nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat.
        </p>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 mt-16 w-full max-w-5xl mx-auto px-4 sm:px-8 lg:px-4"
      >
        {steps.map((step, index) => (
          <motion.div
            variants={itemVariants}
            key={index}
            className="text-center relative group"
          >
            <div className="absolute -top-4 left-4 md:-left-4 lg:-left-4 w-10 h-10 rounded-full border-3 border-[#ED3C6A] flex items-center justify-center bg-white font-bold text-[#ED3C6A] shadow-sm z-10 transition-transform group-hover:scale-110">
              {step.number}
            </div>
            <div className="border border-[#FDEBF0] rounded-2xl h-48 flex items-center justify-center bg-white shadow-sm hover:shadow-md transition-shadow relative overflow-visible px-6 group-hover:-translate-y-1 duration-300">
              <Image
                src={step.image}
                alt={step.title}
                width={70}
                height={70}
                className="object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <p className="mt-5 text-[0.95rem] md:text-base font-semibold text-gray-800 max-w-[220px] mx-auto leading-snug">
              {step.title}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
