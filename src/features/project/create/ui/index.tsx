"use client";

import React from "react";
import { useSwiper } from "swiper/react";
import { motion } from "framer-motion";
import { FiAlertTriangle } from "react-icons/fi";
import { createProjectStore } from "@/features/project/create/model";
// Instances

import { useLocale, useTranslations } from "next-intl";
import { observer } from "mobx-react-lite";

// Добавлен тип для языковых опций
type LanguageOption = {
  value: string;
  label: string;
};

export const CreateProject = observer(() => {
  const t = useTranslations("ProjectStart");
  const locale = useLocale();

  const { category_id, setCategoryId, language, setLanguage, categories } =
    createProjectStore;
  // Добавляем список доступных языков
  const languageOptions: LanguageOption[] = [
    { value: "uz", label: "O'zbekcha" },
    { value: "ru", label: "Русский" },
    { value: "en", label: "English" },
  ];

  const swiper = useSwiper();

  return (
    <div className="flex flex-col items-start justify-start py-6 px-4 sm:px-8">
      {/* Progress Bar */}
      <div className="w-full max-w-2xl mx-auto mb-8">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-primary/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary transition-all duration-500"
              style={{ width: "25%" }}
            />
          </div>
          <span className="text-sm font-medium text-primary">1 / 4</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        {/* Header Section */}
        <div className="text-center space-y-6 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-primary"
          >
            {t("introduction")}
          </motion.h2>

          <div className="space-y-4 text-primary/80">
            <motion.p
              className="text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {t("choose_category")}
            </motion.p>
            <motion.p
              className="text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {t("extra_desc")}
            </motion.p>
          </div>
        </div>

        {/* Form Section */}
        <motion.form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Блок выбора категории */}
          <div className="flex w-full justify-center">
            <div className="relative w-full">
              <label className="block text-sm font-medium text-primary/80 mb-2">
                {t("category")}
              </label>
              <select
                onChange={(e) => setCategoryId(e.target.value)}
                value={category_id}
                className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/30 appearance-none cursor-pointer"
              >
                <option value="">{t("select_category")}</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Блок выбора языка - ДОБАВЛЕНО */}
          <div className="flex w-full justify-center">
            <div className="relative w-full">
              <label className="block text-sm font-medium text-primary/80 mb-2">
                {t("project_lang")}
              </label>
              <select
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value as "uz" | "en" | "ru")
                }
                className="w-full px-4 py-3 rounded-xl border-2 border-primary/20 bg-white focus:border-secondary focus:ring-2 focus:ring-secondary/30 appearance-none cursor-pointer"
              >
                {languageOptions.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {/* Divider */}
          <div className="border-t border-primary/20 my-10" />
          <div className="flex justify-end gap-6">
            <motion.button
              onClick={() => category_id && swiper.slideNext()}
              // Можно добавить проверку языка, если нужно:
              // disabled={!subcategory_id || !projectLanguage}
              disabled={!category_id}
              whileHover={!category_id ? {} : { scale: 1.05 }}
              whileTap={!category_id ? {} : { scale: 0.95 }}
              className={`px-8 py-3 rounded-xl font-medium transition-all ${
                !category_id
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
