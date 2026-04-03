"use client";
import Image from "next/image";
import { motion } from "motion/react";


type Tool = {
  name: string;
  logo: string;
  highlight?: boolean;
};

const tools: Tool[] = [
  {
    name: "PriceLabs",
    logo: "/toolsi1.png",
    highlight: true,
  },
  {
    name: "Wheelhouse",
    logo: "/toolsi2.png",
  },
  {
    name: "Beyond Pricing",
    logo: "/toolsi3.png",
  },
  {
    name: "Hostfully",
    logo: "/toolsi4.png",
  },
  {
    name: "Guesty",
    logo: "/toolsi5.png",
  },
  {
    name: "Lodgify",
    logo: "/toolsi6.png",
  },
  {
    name: "Hostfully",
    logo: "/toolsi4.png",
  },
  {
    name: "Guesty",
    logo: "/toolsi5.png",
  },
  {
    name: "Lodgify",
    logo: "/toolsi6.png",
  },
];


export default function ToolsSection() {


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring" as const, stiffness: 200, damping: 20 },
    },
  };

  
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="tools"
      className="bg-gray-50 py-16 px-4"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold">
          Our <span className="text-[#ED3C6A]">Tools</span>
        </h2>
        <p className="text-sm mt-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-10 max-w-4xl mx-auto"
      >
        {tools.map((tool, index) => (
          <motion.div
            variants={itemVariants}
            key={index}
            className={`flex items-center justify-center h-24 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
              tool.highlight
                ? "bg-white shadow-md border-pink-300"
                : "bg-white border-gray-200 hover:shadow-md hover:border-pink-200/50"
            }`}
          >
            <Image
              src={tool.logo}
              alt={tool.name}
              width={120}
              height={40}
              className="object-contain"
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
