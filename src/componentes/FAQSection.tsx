"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";


const faqs: { question: string; answer: string }[] = [
  {
    question: "Is there a free trial available?",
    answer:
      "Yes, you can try us for free for 30 days. If you want, we’ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.",
  },
  {
    question: "Can I change my plan later?",
    answer: "Yes, you can upgrade or downgrade your plan at any time.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "You can cancel anytime. No hidden fees or charges.",
  },
  {
    question: "Can other info be added to an invoice?",
    answer: "Yes, you can customize invoice details from your dashboard.",
  },
  {
    question: "How does billing work?",
    answer: "Billing is done monthly or annually based on your plan.",
  },
  {
    question: "How do I change my account email?",
    answer: "You can update your email from account settings.",
  },
];


export default function FAQSection() {


  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const toggleFAQ: (index: number) => void = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 },
    },
  };


  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: "-50px" }}
      id="faq"
      className="py-20 md:py-28 bg-white flex justify-center px-4"
    >
      <div className="max-w-3xl w-full">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Frequently asked <span className="text-[#ED3C6A]">questions</span>
          </h2>
          <p className="mt-4 text-[0.95rem] md:text-base max-w-xl mx-auto leading-relaxed">
            Everything you need to know about the product and billing.
          </p>
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                variants={itemVariants}
                key={index}
                className="border-b border-gray-100 last:border-0 pb-4 md:pb-6"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left py-2 hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <span
                    className={`font-semibold text-base md:text-[1.05rem] transition-colors duration-300 ${isOpen ? "text-[#ED3C6A]" : "text-gray-900"}`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`transition-transform duration-300 flex items-center justify-center shrink-0 w-6 h-6 rounded-full bg-rose-50 text-[#ED3C6A]`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden pr-6 sm:pr-12"
                    >
                      <p className="text-[0.9rem] md:text-[0.95rem] mt-3 pb-2 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}
