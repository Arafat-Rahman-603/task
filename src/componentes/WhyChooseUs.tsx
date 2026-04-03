"use client";
import Image from "next/image";
import { FaCheck } from "react-icons/fa6";
import { motion } from "motion/react";


const features = [
  "Brilliant Client Service",
  "Flexibility & Adaptability",
  "We make it Personal",
  "We have expart in our team",
];


function WhyChooseUs() {


  return (
    <section
      id="whychooseus"
      className="w-full flex justify-center items-center py-16 md:py-20 bg-white"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFF0F4] rounded-[2.5rem] p-8 md:p-14 lg:p-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-8 relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full z-20"
          >
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 mb-6 leading-[1.2]">
              Few Reasons Why you
              <br />
              Choose us?
            </h2>
            <p className="text-[0.9rem] md:text-sm font-semibold text-gray-700 mb-10 leading-relaxed max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation
            </p>
            <div className="space-y-5 mb-10">
              {features.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="bg-[#FFD3DB] text-[#ED3C6A] rounded-full flex items-center justify-center shrink-0 w-6 h-6">
                    <FaCheck size={12} />
                  </div>
                  <p className="text-gray-900 font-bold text-sm md:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
            <button className="bg-[#ED3C6A] text-white px-7 py-3 rounded-lg font-semibold hover:bg-rose-600 transition-all hover:scale-105 duration-300 shadow-sm flex items-center gap-2">
              Schedule A Meeting
              <span className="text-lg leading-none">→</span>
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 relative flex justify-center items-end w-full min-h-[450px] lg:min-h-[500px] mt-10 lg:mt-0 z-10"
          >
            <div className="absolute right-0 bottom-30 z-0 w-full h-[120%] flex items-end justify-center pointer-events-none scale-110 lg:scale-[1.3]">
              <Image
                src="/Chooseuspersonbg.png"
                alt="decor background"
                width={400}
                height={400}
                className="object-contain"
                priority
              />
            </div>
            <div className="relative bottom-22 sm:bottom-8 w-50 md:w-full z-100 flex items-end justify-center h-full">
              <Image
                src="/person.png"
                alt="Professional representative"
                width={300}
                height={300}
                className="object-contain"
                priority
              />
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-2 sm:top-22 -left-6 md:-left-16 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.06)] rounded-xl p-3.5 z-20 w-[240px] flex flex-row items-center gap-4"
            >
              <Image
                src="/chooseushome.png"
                alt="Room preview"
                width={100}
                height={70}
                className="rounded-lg object-cover w-[90px] h-[65px]"
              />
              <div className="flex flex-col flex-1 justify-center">
                <div className="w-full h-1.5 bg-gray-200 rounded-full mb-1.5"></div>
                <div className="w-[70%] h-1.5 bg-gray-200 rounded-full mb-3"></div>
                <div className="flex text-yellow-400 text-[0.6rem] mb-1 gap-[1px]">
                  ★★★★<span className="text-gray-300">★</span>
                </div>
                <p className="text-sm font-extrabold text-[#ED3C6A]">
                  $75
                  <span className="text-[0.6rem] text-gray-800 font-medium">
                    /night
                  </span>
                </p>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -right-2 w-20 h-20 sm:w-30 sm:h-30 sm:right-10 md:-right-1 top-30 sm:top-20 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.06)] rounded-[1.25rem] p-4 z-20 grid grid-cols-2 gap-3"
            >
              <Image
                src="/Chooseusi4.png"
                alt="Airbnb"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <Image
                src="/Chooseusi3.png"
                alt="Booking"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <Image
                src="/Chooseusi2.png"
                alt="Expedia"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <Image
                src="/Chooseusi1.png"
                alt="Tripadvisor"
                width={40}
                height={40}
                className="rounded-lg"
              />
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute bottom-20 -left-10 md:-left-10 md:-bottom-12 p-1 z-30"
            >
              <Image
                src="/calender.png"
                alt="Calendar widget"
                width={240}
                height={160}
                className="object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


export default WhyChooseUs;