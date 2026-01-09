import { useState } from "react";
import { Clock } from "lucide-react";
import { CardProps } from "./types";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/shared/lib/cn";

export const Card: React.FC<CardProps> = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <motion.div
      className="relative"
      whileHover="hover"
      initial="initial"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      <Link
        href={`/project/${project.id}`}
        className={cn(
          "block bg-white rounded-xl shadow-sm",
          "border border-primary/20 transition-all duration-300",
          "hover:shadow-lg relative overflow-hidden"
        )}>
        <motion.div
          className="relative aspect-video"
          variants={{
            initial: { scale: 1 },
            hover: { scale: 1.05 },
          }}>
          <video
            src={project.avatar || "/placeholder.svg"}
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            poster="/bd.jpeg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
        </motion.div>

        <div className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-primary line-clamp-2 hover:text-secondary transition-colors">
                {project.title}
              </h3>

              {/* Progress Bar */}
              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-sm text-primary/80">
                  <span>{project.fundingPercentage}%</span>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{project.daysLeft} kun qoldi</span>
                  </div>
                </div>
                <div className="h-2 bg-primary/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full transition-all duration-500"
                    style={{ width: `${project.fundingPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            <motion.button
              className="z-10 text-secondary/80 hover:text-secondary transition-colors"
              onClick={(e) => {
                e.preventDefault();
                setIsBookmarked(!isBookmarked);
              }}
              whileTap={{ scale: 0.9 }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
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
        </div>
      </Link>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute top-full left-0 right-0 bg-white p-4 shadow-xl rounded-b-lg border border-primary/20 z-30"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}>
            <p className="text-primary/80 text-sm leading-relaxed">
              {project.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
