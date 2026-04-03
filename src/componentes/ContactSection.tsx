"use client";
import Image from "next/image";
import { motion } from "motion/react";


export default function ContactSection() {


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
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
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      id="contact"
      className="w-full flex justify-center items-center pb-20 md:pb-28 bg-white px-4"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-[#F8F9FA] rounded-[2rem] px-6 py-12 md:px-12 md:py-16 text-center max-w-3xl w-full border border-gray-100 flex flex-col items-center"
      >
        <motion.div
          variants={itemVariants}
          className="flex justify-center items-center -space-x-4 mb-8"
        >
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf8A038paeiMGsc-2yhHmOrCVXPat4GwG39Q&s"
            alt="Support team member"
            width={55}
            loading="lazy"
            height={55}
            className="rounded-full border-[3px] border-[#F8F9FA] shadow-sm object-cover w-12 h-12 md:w-14 md:h-14 z-10 hover:-translate-y-1 transition-transform relative cursor-pointer"
          />
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnVmlBXmZLFtv-Umm3Mzoy7MyY5vuhJ26azw&s"
            alt="Support team member"
            width={65}
            height={65}
            loading="lazy"
            className="rounded-full border-[3px] border-[#F8F9FA] shadow-sm object-cover w-16 h-16 md:w-16 md:h-16 z-20 scale-110 hover:-translate-y-1 transition-transform relative cursor-pointer"
          />
          <Image
            src="https://img.freepik.com/premium-vector/young-man-glasses-suit-tie-with-blue-eyes-face-icon-portrait_768258-1506.jpg"
            alt="Support team member"
            width={55}
            loading="lazy"
            height={55}
            className="rounded-full border-[3px] border-[#F8F9FA] shadow-sm object-cover w-12 h-12 md:w-14 md:h-14 z-10 hover:-translate-y-1 transition-transform relative cursor-pointer"
          />
        </motion.div>
        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 tracking-tight"
        >
          Still have Questions?
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-[0.95rem] md:text-base max-w-md leading-relaxed pb-4"
        >
          Can’t find the answer you’re looking for? Please chat to our friendly
          team.
        </motion.p>
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#ED3C6A] text-white font-semibold px-8 py-3.5 rounded-md cursor-pointer hover:bg-rose-600 shadow-sm hover:shadow-md transition-all duration-300"
        >
          Get in touch
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
