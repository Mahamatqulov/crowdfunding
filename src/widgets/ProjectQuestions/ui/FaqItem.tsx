"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <motion.div
      className={`border rounded-xl mb-4 ${
        isOpen
          ? "border-secondary bg-secondary/10"
          : "border-primary/20 hover:border-primary/40"
      }`}
      initial={false}>
      <motion.button
        onClick={toggleOpen}
        className="flex justify-between items-center w-full p-6 text-left"
        aria-expanded={isOpen}>
        <span className="text-lg font-semibold text-primary">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-primary text-xl ml-4">
          {isOpen ? <AiOutlineMinus /> : <AiOutlinePlus />}
        </motion.div>
      </motion.button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: 1,
              height: "auto",
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            }}
            exit={{
              opacity: 0,
              height: 0,
              transition: {
                duration: 0.2,
                ease: "easeInOut",
              },
            }}
            className="overflow-hidden">
            <div className="px-6 pb-6 pt-2 text-primary/80">{answer}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FAQItem;
