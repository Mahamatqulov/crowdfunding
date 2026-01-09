"use client";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

export const MiniHeader = () => {
  return (
    <>
      <header className="w-full bg-white/95 backdrop-blur-sm sticky top-0 z-50 border-b border-primary/10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 flex justify-center items-center h-16 md:h-20">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link
              href="/"
              className={`font-blenda text-3xl md:text-4xl font-bold text-primary hover:text-secondary transition-colors`}
              aria-label="Smart Start - Asosiy sahifa">
              SmartStart
            </Link>
          </motion.div>
        </motion.div>
      </header>
    </>
  );
};
