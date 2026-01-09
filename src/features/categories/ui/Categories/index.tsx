"use client";

import React from "react";
import { IoIosArrowBack, IoIosArrowForward, IoIosClose } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const categories = [
  "San'at",
  "Komikslar",
  "Hunarmandchilik",
  "Raqqoslik",
  "Dizayn",
  "Moda",
  "Film",
  "Ovqat",
  "O'yinlar",
  "Jurnalistika",
  "Musiqa",
  "Fotografiya",
  "Nashriyot",
  "Texnologiya",
  "Teatr",
  "Kashf qilish",
];

export const Categories = ({
  isOpen,
  setOpen,
}: {
  isOpen: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <div className="border-b border-primary/20">
      {/* Desktop Categories */}
      <nav
        className={cn(
          "container relative mx-auto hidden md:block py-3",
          "text-lg xl:text-xl text-primary/90"
        )}>
        <Swiper
          modules={[Navigation]}
          spaceBetween={16}
          direction="horizontal"
          slidesPerView={"auto"}
          navigation={{
            nextEl: ".categories-next",
            prevEl: ".categories-prev",
          }}
          breakpoints={{
            640: {
              slidesPerView: 4,
            },
            768: {
              slidesPerView: 5,
            },
            1024: {
              slidesPerView: 6,
            },
            1280: {
              slidesPerView: 8,
            },
          }}>
          {categories.map((category, index) => (
            <SwiperSlide key={`Category-${index}`} className="!w-auto">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                className={cn(
                  "inline-block hover:text-secondary transition-colors",
                  "px-4 py-2 rounded-lg"
                  // index === 0 && "bg-secondary/20 font-semibold"
                )}>
                {category}
              </motion.a>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        <div className="absolute top-1/2 -translate-y-1/2 -left-4 -right-4 flex justify-between pointer-events-none">
          <button className="categories-prev pointer-events-auto bg-white/80 hover:bg-white backdrop-blur-sm p-2 rounded-full shadow-lg hover:shadow-xl transition-all -translate-x-4">
            <IoIosArrowBack className="text-2xl text-primary hover:text-secondary" />
          </button>
          <button className="categories-next pointer-events-auto bg-white/80 hover:bg-white backdrop-blur-sm p-2 rounded-full shadow-lg hover:shadow-xl transition-all translate-x-4">
            <IoIosArrowForward className="text-2xl text-primary hover:text-secondary" />
          </button>
        </div>
      </nav>

      {/* Mobile Categories */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={cn(
              "fixed z-50 top-0 right-0 h-screen w-80",
              "flex flex-col bg-primary/95 backdrop-blur-lg",
              "p-6 shadow-2xl"
            )}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Kategoriyalar</h2>
              <motion.button
                onClick={() => setOpen(false)}
                whileHover={{ rotate: 90 }}
                className="text-white hover:text-secondary p-2">
                <IoIosClose className="text-3xl" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {categories.map((category, index) => (
                <motion.a
                  key={`Mobile-Category-${index}`}
                  href="#"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    "flex items-center justify-between w-full",
                    "py-3 px-4 rounded-lg text-white",
                    "hover:bg-secondary/30 transition-colors",
                    "group"
                  )}>
                  <span>{category}</span>
                  <IoIosArrowForward className="text-xl opacity-70 group-hover:opacity-100" />
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
};
