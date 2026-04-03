"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";


function Services() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 },
    },
  };

  const services: {
    heading: string;
    para: string;
    src: string;
    width: number;
    height?: number;
  }[] = [
    {
      heading: "Manage Property Listings",
      para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      src: "/si1.png",
      width: 100,
    },
    {
      heading: "Manage Customer Bookings",
      para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
      src: "/si2.png",
      width: 100,
    },
    {
      heading: "Schedule House Cleaning",
      para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
      src: "/si3.png",
      width: 100,
    },
    {
      heading: "Monitor Guest Reviews",
      para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      src: "/si4.png",
      width: 100,
    },
    {
      heading: "Track & Report Expenses",
      para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
      src: "/si5.png",
      width: 100,
    },
    {
      heading: "Guest Inquiry & Support",
      para: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      src: "/si6.png",
      width: 100,
    },
  ];

  
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      id="services"
      className="w-full pb-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center text-center mb-12 sm:mb-16 px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Our <span className="text-rose-500">Services</span>
          </h2>
          <p className="text-[0.95rem] md:text-base text-gray-500 max-w-4xl leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-20 lg:px-20 w-full mt-6"
        >
          {services.map((service, index) => (
            <motion.div
              variants={cardVariants}
              key={index}
              className="flex flex-col border border-rose-100 items-center sm:items-start text-center sm:text-left bg-white p-4 sm:p-6 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-2 hover:border-rose-200 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors shrink-0">
                <Image
                  src={service.src}
                  alt={service.heading}
                  width={100}
                  height={100}
                  className="w-8 h-8 sm:w-14 sm:h-14 object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-[1.5rem] font-bold text-gray-900 mb-3 sm:pr-10">
                {service.heading}
              </h3>
              <p className="text-[0.9rem] leading-relaxed sm:pr-10">
                {service.para}
              </p>
              <button className="mt-6 px-5 py-2 text-rose-500 font-medium border border-rose-500 rounded-full group-hover:bg-rose-50 hover:scale-105 duration-300 cursor-pointer transition-all">
                Learn More
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
export default Services;
