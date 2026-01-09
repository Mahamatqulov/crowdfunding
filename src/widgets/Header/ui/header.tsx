"use client";

import React, { useState } from "react";
import { Categories } from "@/features/categories";
import Link from "next/link";
import { GiHamburgerMenu } from "react-icons/gi";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { LanguageSelect } from "@/features/language-select";
import { useTranslations } from "next-intl";

const Profile = dynamic(() => import("@/features/profile"), { ssr: false });

export const Header: React.FC = () => {
  const t = useTranslations("Header");

  const [isOpen, setOpen] = useState(false);

  return (
    <div className="bg-white shadow-sm">
      <header className="mx-auto flex flex-wrap flex-col md:flex-row items-center justify-between px-4 md:px-6 py-4 gap-2 md:gap-4 transition-all duration-300 container">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}>
          <Link
            href="/"
            className={cn(
              "font-blenda",
              "outline-none text-4xl md:text-5xl font-bold text-primary hover:text-secondary transition-colors",
              "transform hover:scale-105 active:scale-95"
            )}>
            SmartStart
          </Link>
        </motion.div>

        <div className="w-full md:w-auto flex justify-between items-center gap-4 md:gap-6">
          <div className="flex items-center gap-3 md:gap-6">
            <LanguageSelect />
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="#"
                className={cn(
                  "word-break rounded-lg bg-secondary px-4 py-2.5 w-fit text-center inline-block",
                  "text-white text-sm md:text-base font-semibold",
                  "shadow-md hover:shadow-lg transition-all",
                  "hover:bg-[#ff5a1f] transform active:scale-95"
                )}>
                {t("creators")}
              </Link>
            </motion.div>

            <motion.div>
              <Profile />
            </motion.div>
          </div>

          <motion.button
            onClick={() => setOpen(!isOpen)}
            className="block md:hidden p-2 text-primary hover:text-secondary transition-colors"
            whileTap={{ rotate: 90 }}>
            <GiHamburgerMenu className="text-2xl" />
          </motion.button>
        </div>
      </header>

      <Categories isOpen={isOpen} setOpen={setOpen} />
    </div>
  );
};
