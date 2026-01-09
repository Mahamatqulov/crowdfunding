"use client";
import { Clock, ChevronLeft, ChevronRight } from "lucide-react";

// React
import { useState } from "react";

// Ui imports
import { Card } from "@/entities/project/ui";
import { projects } from "@/shared/lib/data";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/lib/cn";

export function RecommendProjects() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(projects.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = projects.slice(startIndex, startIndex + itemsPerPage);

  const handlePrev = () => currentPage > 1 && setCurrentPage((p) => p - 1);
  const handleNext = () =>
    currentPage < totalPages && setCurrentPage((p) => p + 1);

  return (
    <div className="container mx-auto px-4 py-14 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Featured Project */}
        <div className="lg:col-span-2">
          <h2 className="text-primary/80 font-medium text-sm uppercase mb-4 tracking-wider py-2">
            Maxsus loyihalar
          </h2>
          <motion.div
            className="group relative bg-white rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-gray-100/50"
            whileHover={{ scale: 1.005 }}>
            <div className="relative overflow-hidden rounded-t-xl">
              <video
                src="/video.mp4"
                className="w-full h-[318px] object-cover transform group-hover:scale-105 transition-transform duration-300"
                autoPlay
                loop
                muted
                poster="/bd.jpeg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>

            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-primary line-clamp-2 hover:text-secondary transition-colors">
                          Kannibal Dunyo: Shafqatsiz Dystopik Dunyoda Omon
                          qolish uchun Kurash
                        </h3>
                      </div>
                    </div>

                    <motion.button
                      onClick={() => setIsBookmarked(!isBookmarked)}
                      whileTap={{ scale: 0.9 }}
                      className="text-secondary/80 hover:text-secondary transition-colors">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-7 w-7"
                        fill={isBookmarked ? "currentColor" : "none"}
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                        />
                      </svg>
                    </motion.button>
                  </div>

                  <div className="flex items-center mt-3 text-sm text-primary/70">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>9 kun qoldi</span>
                    <span className="mx-2">•</span>
                    <span className="font-semibold text-secondary">
                      1074% moliyalashtirilgan
                    </span>
                  </div>

                  <p className="mt-4 text-primary/80 leading-relaxed">
                    Post-apokaliptik dunyoda to`rt ta’rifdan biri sifatida
                    kurashing, bu kengaytiriladigan duel karta o`yinida.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recommended Projects */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-primary/80 font-medium text-sm uppercase tracking-wider">
              Tavsiya etilganlar
            </h2>
            <div className="hidden md:flex items-center space-x-2">
              <motion.button
                onClick={handlePrev}
                disabled={currentPage === 1}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "p-2 rounded-lg text-primary/70 hover:text-primary hover:bg-primary/5",
                  "disabled:opacity-40 disabled:hover:bg-transparent"
                )}>
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
              <motion.button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "p-2 rounded-lg text-primary/70 hover:text-primary hover:bg-primary/5",
                  "disabled:opacity-40 disabled:hover:bg-transparent"
                )}>
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="wait">
              {currentItems.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}>
                  <Card project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Pagination */}
      <motion.div
        className="flex justify-center mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}>
        <div className="flex items-center space-x-2 bg-primary/5 rounded-full p-2">
          {[...Array(totalPages)].map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              whileHover={{ scale: 1.1 }}
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center",
                currentPage === index + 1
                  ? "bg-secondary text-white font-semibold"
                  : "text-primary/70 hover:bg-primary/10"
              )}>
              {index + 1}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
