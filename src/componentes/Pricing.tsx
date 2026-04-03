"use client";
import React, { useState } from "react";
import { FaCheck } from "react-icons/fa6";
import { FaXmark } from "react-icons/fa6";
import { motion } from "motion/react";


type Plan = {
  name: string;
  price: number;
  features: { text: string; available: boolean }[];
  highlight?: boolean;
};


const plans: Plan[] = [
  {
    name: "Freebie",
    price: 0,
    features: [
      { text: "20,000+ of PNG & SVG graphics", available: true },
      { text: "Access to 100 million stock images", available: true },
      { text: "Upload custom icons and fonts", available: false },
      { text: "Unlimited Sharing", available: false },
      { text: "Upload graphics & video in up to 4k", available: false },
      { text: "Unlimited Projects", available: false },
      { text: "Instant Access to our design system", available: false },
      { text: "Create teams to collaborate on designs", available: false },
    ],
  },
  {
    name: "Professional",
    price: 25,
    highlight: true,
    features: [
      { text: "20,000+ of PNG & SVG graphics", available: true },
      { text: "Access to 100 million stock images", available: true },
      { text: "Upload custom icons and fonts", available: true },
      { text: "Unlimited Sharing", available: true },
      { text: "Upload graphics & video in up to 4k", available: true },
      { text: "Unlimited Projects", available: true },
      { text: "Instant Access to our design system", available: false },
      { text: "Create teams to collaborate on designs", available: false },
    ],
  },
  {
    name: "Enterprise",
    price: 100,
    features: [
      { text: "20,000+ of PNG & SVG graphics", available: true },
      { text: "Access to 100 million stock images", available: true },
      { text: "Upload custom icons and fonts", available: true },
      { text: "Unlimited Sharing", available: true },
      { text: "Upload graphics & video in up to 4k", available: true },
      { text: "Unlimited Projects", available: true },
      { text: "Instant Access to our design system", available: true },
      { text: "Create teams to collaborate on designs", available: true },
    ],
  },
];


export default function Pricing() {


  const [isYearly, setIsYearly] = useState(false);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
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
    <motion.div
      id="pricing"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center pb-12 sm:px-20 px-10"
    >
      <h1 className="text-3xl font-bold">
        Airbnb Assistant <span className="text-[#ED3C6A]">pricing</span>
      </h1>
      <p className=" mt-3">Choose a plan that’s right for you</p>
      <div className="flex items-center gap-4 mt-6 text-sm text-gray-600 transition-colors">
        <span className={!isYearly ? "font-bold text-gray-900" : ""}>
          Pay Monthly
        </span>
        <div
          className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${isYearly ? "bg-[#ED3C6A]" : "bg-gray-300"}`}
          onClick={() => setIsYearly(!isYearly)}
        >
          <div
            className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform duration-300 ${isYearly ? "translate-x-7" : "translate-x-1"}`}
          />
        </div>
        <span className={isYearly ? "font-bold text-gray-900" : ""}>
          Pay Yearly
        </span>
        <span className="text-rose-600 font-semibold text-xs bg-rose-100 px-2 py-1 rounded-full">
          Save 25%
        </span>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid md:grid-cols-3 gap-6 mt-10 w-full max-w-6xl pt-10"
      >
        {plans.map((plan, i) => (
          <motion.div
            variants={itemVariants}
            key={i}
            className={`rounded-xl p-6 border ${
              plan.highlight
                ? "bg-[#ED3C6A] text-white scale-105 shadow-xl"
                : "bg-white border-[#ED3C6A]"
            }`}
          >
            <h2 className="text-lg font-semibold">{plan.name}</h2>
            <div className="mt-4 flex items-start">
              <span className="text-4xl font-bold leading-none">
                ${isYearly ? Math.floor(plan.price * 0.75) : plan.price}
              </span>
              <span className="text-sm font-medium ml-1 mt-1 opacity-80">
                /month
              </span>
            </div>
            <button
              className={`mt-4 w-full py-2 rounded-md cursor-pointer hover:scale-105 transition-all duration-300 ${
                plan.highlight
                  ? "bg-white text-rose-500"
                  : "border border-rose-500 text-rose-500"
              }`}
            >
              Get Started Now
            </button>
            <ul className="mt-6 space-y-3 text-sm">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span
                    className={`flex items-center w-6 h-6 justify-center rounded-full text-xs ${
                      feature.available
                        ? "bg-[#ED3C6A] text-white"
                        : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {feature.available ? (
                      <FaCheck
                        className={`${plan.highlight ? "bg-gray-50 w-5 h-5 p-1 rounded-full text-[#ED3C6A]" : ""}`}
                      />
                    ) : (
                      <FaXmark
                        className={`${plan.highlight ? "bg-gray-300 text-[#ED3C6A]" : ""}`}
                      />
                    )}
                  </span>
                  <span
                    className={
                      !feature.available ? "text-gray-400 line-through" : ""
                    }
                  >
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
