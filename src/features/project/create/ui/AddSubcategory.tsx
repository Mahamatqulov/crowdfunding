"use client";

import React from "react";
import { useSwiper } from "swiper/react";

import { motion } from "framer-motion";
// React icons
import {
  FiPenTool,
  FiFileText,
  FiAlertTriangle,
  FiChevronLeft as HiOutlineArrowNarrowLeft,
} from "react-icons/fi";
import { createProjectStore } from "../model";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";

export const AddSubcategory = observer(() => {
  const { title, setTitle, description, setDescription } = createProjectStore;
  const swiper = useSwiper();

  const t = useTranslations("AddSubcategory");

  return (
    <div className="swiper-slide flex flex-col items-start justify-start py-6 px-4 sm:px-8">
      {/* Progress Bar */}
      <div className="w-full max-w-2xl mx-auto mb-8">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-primary/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary transition-all duration-500"
              style={{ width: "50%" }}
            />
          </div>
          <span className="text-sm font-medium text-primary">2 / 4</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        {/* Header Section */}
        <motion.div
          className="text-center space-y-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            {t("enter_title_desc")}
          </h2>
          <p className="text-xl text-primary/70">{t("guide")}</p>
        </motion.div>

        {/* Form Section */}
        <motion.form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Title Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary/80 flex items-center gap-2">
              <FiPenTool className="text-secondary" />
              {t("title")}
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 focus:border-secondary focus:ring-2 focus:ring-secondary/30 placeholder:text-primary/50"
              placeholder={t("title_placeholder")}
              maxLength={120}
            />
            <div className="text-sm text-primary/50 text-right">
              {title.length}/120
            </div>
          </div>

          {/* Description Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-primary/80 flex items-center gap-2">
              <FiFileText className="text-secondary" />
              {t("description")}
            </label>
            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 focus:border-secondary focus:ring-2 focus:ring-secondary/30 placeholder:text-primary/50"
              placeholder={t("description_placeholder")}
              maxLength={2000}
            />
            <div className="text-sm text-primary/50 text-right">
              {description.length}/2000
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-primary/20 my-10" />

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <motion.button
              onClick={() => swiper.slidePrev()}
              className="flex items-center gap-2 text-primary/70 hover:text-primary transition-colors"
              whileHover={{ x: -5 }}
            >
              <HiOutlineArrowNarrowLeft className="text-secondary" />
              {t("back_page")}
            </motion.button>

            <motion.button
              onClick={() => title && swiper.slideNext()}
              disabled={!title}
              whileHover={!title ? {} : { scale: 1.05 }}
              whileTap={!title ? {} : { scale: 0.95 }}
              className={`px-8 py-3 rounded-xl font-medium transition-all ${
                !title
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-secondary text-white hover:bg-secondary/90"
              }`}
            >
              {t("next_page")}
            </motion.button>
          </div>
        </motion.form>

        {/* Warning Section */}
        <motion.div
          className="mt-16 p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex items-start gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <FiAlertTriangle className="flex-shrink-0 text-yellow-600 mt-1" />
          <p className="text-sm text-yellow-700">{t("notice")}</p>
        </motion.div>
      </div>
    </div>
  );
});
