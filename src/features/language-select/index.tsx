"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiCheck } from "react-icons/fi";
import { useRouter } from "@/i18n/navigation";
import { usePathname } from "next/navigation";

const languages: Record<string, { code: string; label: string }> = {
  uz: {
    code: "UZB",
    label: "O'zbekcha",
  },
  en: {
    code: "ENG",
    label: "English",
  },
  ru: {
    code: "RUS",
    label: "Русский",
  },
};

export const LanguageSelect = () => {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(
    languages[currentLocale as string]
  );

  const switchLanguage = (locale: string) => {
    router.replace(pathname.replace(`${currentLocale}`, ""), { locale });
    setSelectedLang(languages[locale]);
    setIsOpen(false);
  };
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors">
        <span className="font-medium text-primary">{selectedLang.code}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="text-primary">
          <FiChevronDown />
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-48 z-50 bg-white rounded-xl shadow-lg border border-primary/10 overflow-hidden">
            {Object.keys(languages).map((lang) => (
              <li
                key={languages[lang].code}
                className="group relative hover:bg-primary/5 transition-colors">
                <button
                  onClick={() => {
                    switchLanguage(lang);
                  }}
                  className="w-full px-4 py-3 text-left flex items-center justify-between text-primary">
                  <span>{languages[lang].label}</span>
                  {selectedLang.code === languages[lang].code && (
                    <FiCheck className="text-secondary" />
                  )}
                </button>

                {/* Декоративная линия */}
                {languages[lang].code !== "RUS" && (
                  <div className="mx-4 border-t border-primary/5 group-last:hidden" />
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
