"use client";
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";
import { motion } from "motion/react";


export default function Footer() {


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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 },
    },
  };


  return (
    <footer id="footer" className="w-full bg-gray-100">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-7xl mx-auto px-6 md:px-20 py-12 md:py-16 grid grid-cols-1 md:grid-cols-5 gap-10"
      >
        <motion.div variants={itemVariants} className="md:col-span-2 md:pr-12">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            <span className="text-blue-500">G</span>
            <span className="text-red-500">o</span>
            <span className="text-yellow-500">o</span>
            <span className="text-blue-500">g</span>
            <span className="text-green-500">l</span>
            <span className="text-red-500">e</span>
          </h1>
          <p className="text-xs mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            dictum aliquet accumsan porta lectus ridiculus in mattisLorem ipsum
            dolor sit amet, consectetur adipiscing elit. Nullam dictum aliquet
            accumsan porta lectus ridiculus in mattis. Netus sodales in volutpat
            ullamcorper amet adipiscing fermentum.
          </p>
          <div className="flex gap-4">
            <FaTwitter className="cursor-pointer hover:text-[#ED3C6A] transition-colors" />
            <FaFacebookF className="cursor-pointer hover:text-[#ED3C6A] transition-colors" />
            <FaInstagram className="cursor-pointer hover:text-[#ED3C6A] transition-colors" />
            <FaGithub className="cursor-pointer hover:text-[#ED3C6A] transition-colors" />
          </div>
        </motion.div>
        <motion.div variants={itemVariants}>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              About
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Features
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Works
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Career
            </li>
          </ul>
        </motion.div>
        <motion.div variants={itemVariants}>
          <h3 className="font-semibold mb-4">Help</h3>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Customer Support
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Delivery Details
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Terms & Conditions
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Privacy Policy
            </li>
          </ul>
        </motion.div>
        <motion.div variants={itemVariants}>
          <h3 className="font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Free eBooks
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Development Tutorial
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              How to - Blog
            </li>
            <li className="cursor-pointer hover:text-[#ED3C6A] transition-colors">
              Youtube Playlist
            </li>
          </ul>
        </motion.div>
      </motion.div>
      <div className="bg-[#230B41] text-white text-center py-6 text-sm">
        &copy; Copyright {new Date().getFullYear()}, All Rights Reserved by XYz
      </div>
    </footer>
  );
}
