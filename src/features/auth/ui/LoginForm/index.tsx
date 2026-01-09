"use client";

import { FaApple } from "react-icons/fa6";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authStore } from "../../model";
import { observer } from "mobx-react-lite";
import { FiAlertCircle } from "react-icons/fi";
import { useTranslations } from "next-intl";

interface ValidType {
  (userEmail: string, userPassword: string): string[];
}

export const LoginForm = observer(() => {
  const t = useTranslations("Login");

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = authStore;

  const validation: ValidType = (userEmail, userPassword) => {
    const errorList: string[] = [];

    if (!userEmail.trim() || !userPassword.trim()) {
      return [t("error_email_existance")];
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      errorList.push(t("error_email_format"));
    }

    if (
      typeof userPassword !== "string" ||
      (userPassword as string).length < 8
    ) {
      errorList.push(t("error_password_length"));
    }

    return errorList;
  };

  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    const validationErrors = validation(email, password);
    setErrors(validationErrors);

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const res = await login(email, password);
      if (res) {
        router.push("/");
      } else {
        setErrors([t("error_email_or_password")]);
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(t("error_login"), error.message);
      } else {
        console.error(t("error_unknown_login"), error);
      }
      setErrors([t("error_server")]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6">
        {/* Email Input */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-primary/20 focus:border-secondary focus:ring-2 focus:ring-secondary/30 transition-all placeholder:text-gray-400"
            type="email"
            placeholder={t("email")}
            aria-label={t("email_location")}
          />
        </motion.div>

        {/* Password Input */}
        <motion.div whileHover={{ scale: 1.02 }}>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-primary/20 focus:border-secondary focus:ring-2 focus:ring-secondary/30 transition-all placeholder:text-gray-400"
            type="password"
            placeholder={t("password")}
            aria-label={t("password_location")}
          />
        </motion.div>

        {/* Error Messages */}
        <AnimatePresence>
          {errors.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="text-red-500 text-sm space-y-1">
              {errors.map((err, index) => (
                <p key={index} className="flex items-center gap-2">
                  <FiAlertCircle className="flex-shrink-0" /> {err}
                </p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Remember Me */}
        <label className="flex items-center gap-3 cursor-pointer text-primary/90">
          <input
            type="checkbox"
            className="h-4 w-4 text-secondary focus:ring-secondary rounded border-primary/30"
          />
          <span className="text-sm">{t("remember_me")}</span>
        </label>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-secondary hover:bg-secondary/90 text-white py-3 rounded-lg font-medium transition-colors"
          type="submit">
          {t("login")}
        </motion.button>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-primary/20"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-primary/60">
              {t("or_word")}
            </span>
          </div>
        </div>

        {/* Social Buttons */}
        <motion.button
          whileHover={{ y: -2 }}
          className="w-full flex items-center justify-center gap-3 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
          <FaApple className="text-xl" />
          <span>{t("google_registrations")}</span>
        </motion.button>

        {/* <motion.button
          whileHover={{ y: -2 }}
          className="w-full flex items-center justify-center gap-3 py-3 bg-[#39579a] text-white rounded-lg hover:bg-[#344e86] transition-colors"
        >
          <IoLogoFacebook className="text-xl" />
          <span>Facebook orqali</span>
        </motion.button> */}

        {/* Footer Text */}
        {/* <div className="text-center text-sm text-primary/70 space-y-2">
          <p>
            Do`stlaringiz qaytib kelganida va loyihalarni ishga tushirganida
            xabardor bo`ling.
          </p>
          <motion.button
            whileHover={{ x: 5 }}
            className="text-secondary font-semibold underline underline-offset-4">
            Batafsil o`qish
          </motion.button>
        </div> */}
      </motion.form>
    </div>
  );
});
