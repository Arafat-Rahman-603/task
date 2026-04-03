"use client";
import Image from "next/image";
import { motion } from "motion/react";


const reviews: {
  name: string;
  image: string;
  text: string;
  bg: string;
  active?: boolean;
}[] = [
  {
    name: "Jenny Wilson",
    image:
      "https://img.freepik.com/premium-vector/young-man-glasses-suit-tie-with-blue-eyes-face-icon-portrait_768258-1506.jpg",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    bg: "bg-[#1E232E]",
  },
  {
    name: "Esther Howard",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnVmlBXmZLFtv-Umm3Mzoy7MyY5vuhJ26azw&s",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    bg: "bg-[#FFC043]",
    active: true,
  },
  {
    name: "Robert Fox",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf8A038paeiMGsc-2yhHmOrCVXPat4GwG39Q&s",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    bg: "bg-[#67C5E0]",
  },
];


export default function ClientReviews() {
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
      className="py-16 flex flex-col items-center"
      id="client-reviews"
    >
      <h2 className="sm:text-3xl text-xl font-bold text-gray-900">
        Check Our Clients <span className="text-[#ED3C6A]">Review</span>
      </h2>
      <p className="text-center text-sm max-w-xl mt-3 mb-12">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="flex flex-col xl:flex-row gap-6 md:gap-8 items-center justify-center w-full px-4 max-w-7xl mx-auto mt-8"
      >
        {reviews.map((review, index) => (
          <motion.div
            variants={itemVariants}
            key={index}
            className={`flex flex-row items-start gap-4 sm:gap-5 rounded-2xl p-6 lg:p-8 transition-transform duration-500 w-full sm:w-[400px] xl:w-[420px] hover:-translate-y-2 cursor-default
              ${
                review.active
                  ? "bg-white shadow-[0_15px_60px_rgba(0,0,0,0.06)] xl:scale-110 z-10 border border-gray-50"
                  : "bg-[#F8F9FA] border border-gray-100"
              }
            `}
          >
            <div className={`shrink-0 rounded-full ${review.bg}`}>
              <Image
                src={review.image}
                alt={review.name}
                width={65}
                height={65}
                className="rounded-full object-cover w-12 h-12 sm:w-16 sm:h-16"
              />
            </div>
            <div className="flex flex-col mt-1">
              <h4 className="font-bold text-[0.95rem] sm:text-base text-gray-900 mb-1">
                {review.name}
              </h4>
              <p className="text-[0.60rem] sm:text-[0.65rem] font-medium mb-3 leading-relaxed tracking-wide pr-2">
                {review.text}
              </p>
              <div className="flex text-yellow-400 text-[0.6rem] gap-[2px]">
                ★★★★<span className="text-gray-300">★</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
