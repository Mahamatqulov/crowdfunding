"use client";
import Link from "next/link";
import React from "react";
import { LoginForm } from "@/features/auth";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const Login = () => {
  const t = useTranslations("Login");

  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-primary/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[480px] bg-white rounded-xl shadow-lg mt-16 p-8">
        <h2 className="text-3xl font-bold text-primary mb-6">{t("login")}</h2>
        <LoginForm />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-[480px] bg-white rounded-xl shadow-lg mt-6 p-8">
        <div className="border-t border-primary/20 mb-6"></div>

        <div className="text-center text-primary/80">
          {t("new_in_website")}
          <Link
            href="/signup"
            className="text-secondary font-semibold hover:text-secondary/80 transition-colors">
            {t("register")}
          </Link>
        </div>

        <div className="border-t border-primary/20 mt-6"></div>

        {/* Раскомментируйте при необходимости
    <p className="text-sm pt-4 text-primary/60 text-center">
      Ushbu sayt reCAPTCHA va Google tomonidan himoyalangan.
      <Link href="#" className="text-secondary hover:text-secondary/80 ml-1">
        Maxfiylik siyosati
      </Link>{" "}
      va
      <Link href="#" className="text-secondary hover:text-secondary/80 ml-1">
        Xizmat ko`rsatish shartlariga
      </Link>{" "}
      ariza berish.
    </p> */}
      </motion.div>
    </div>
  );
};

export default Login;
