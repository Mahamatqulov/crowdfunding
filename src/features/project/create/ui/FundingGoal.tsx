"use client";

import React from "react";
import { useSwiper } from "swiper/react";
import { motion } from "framer-motion";
// React icons
import {
  FiDollarSign,
  FiCalendar,
  FiInfo,
  FiChevronLeft as HiOutlineArrowNarrowLeft,
} from "react-icons/fi";
import { observer } from "mobx-react-lite";
import { createProjectStore } from "../model";
import { useTranslations } from "next-intl";

export const FundingGoal = observer(() => {
  const { funding_goal, setFundingGoal, deadline, setDeadline } =
    createProjectStore;
  const swiper = useSwiper();

  const t = useTranslations("FundingGoal");

  return (
    <div className="swiper-slide  flex flex-col items-start justify-start  py-6 px-4 sm:px-8">
      {/* Progress Bar */}
      <div className="w-full max-w-2xl mx-auto mb-8">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-primary/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary transition-all duration-500"
              style={{ width: "75%" }}
            />
          </div>
          <span className="text-sm font-medium text-primary">3 / 4</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        {/* Header Section */}
        <motion.div
          className="text-center space-y-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            {t("funding_goal")}
          </h2>
          <p className="text-xl text-primary/70">
            {
              "Loyihangiz uchun zarur bo'lgan mablag' miqdorini va yakunlanish muddatini belgilang."
            }
          </p>
        </motion.div>

        {/* Form Section */}
        <motion.form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Deadline Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-primary/80 flex items-center gap-2">
                <FiCalendar className="text-secondary" />
                {t("closing_date")}
              </label>
              <input
                type="datetime-local"
                onChange={(e) => setDeadline(e.target.value)}
                value={deadline}
                className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 focus:border-secondary focus:ring-2 focus:ring-secondary/30"
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>

            {/* Funding Goal Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-primary/80 flex items-center gap-2">
                <FiDollarSign className="text-secondary" />
                {t("cash_amount")}
              </label>
              <div className="relative">
                <input
                  type="number"
                  onChange={(e) => setFundingGoal(Number(e.target.value))}
                  value={funding_goal}
                  className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 focus:border-secondary focus:ring-2 focus:ring-secondary/30 pr-12"
                  placeholder={t("funding_goal_placeholder")}
                  min="100"
                  step="100"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/50">
                  UZS
                </span>
              </div>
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
              onClick={() => swiper.slideNext()}
              disabled={!funding_goal || !deadline}
              whileHover={!funding_goal || !deadline ? {} : { scale: 1.05 }}
              whileTap={!funding_goal || !deadline ? {} : { scale: 0.95 }}
              className={`px-8 py-3 rounded-xl font-medium transition-all ${
                !funding_goal || !deadline
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-secondary text-white hover:bg-secondary/90"
              }`}
            >
              {t("next_page")}
            </motion.button>
          </div>
        </motion.form>

        {/* Important Info */}
        <motion.div
          className="mt-16 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <FiInfo className="flex-shrink-0 text-blue-600 mt-1" />
          <div className="text-sm text-blue-700">
            <p className="font-medium">{t("important_notes")}</p>
            <ul className="list-disc pl-4 mt-2 space-y-2">
              <li>{t("min_amount")}</li>
              <li>{t("max_deadline")}</li>
              <li>{t("notice")}</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
});
