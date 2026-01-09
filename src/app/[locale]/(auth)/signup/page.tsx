"use client";
import Link from "next/link";
import { FaApple } from "react-icons/fa6";
import { SignUpForm } from "@/features/auth";
import { motion } from "framer-motion";

// i18-translations
import { useTranslations } from "next-intl";

const Register = () => {
  const t = useTranslations("SignUp");
  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-primary/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-xl shadow-lg my-12 overflow-hidden">
        <div className="border-b border-primary/10">
          <div className="text-center py-6 text-primary/90">
            {t("do_you_have_an_account")}
            <Link
              href="/login"
              className="text-secondary font-semibold hover:text-secondary/80 transition-colors">
              {t("login")}
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="p-6 md:p-8 space-y-6">
          <h2 className="text-3xl font-bold text-primary">{t("register")}</h2>

          <SignUpForm />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-primary/80">
            <p>
              {t("register_text_one")}
              <Link
                href="#"
                className="text-secondary hover:text-secondary/80 underline underline-offset-4">
                {t("register_text_two")}
              </Link>{" "}
              {t("and_word")}
              <Link
                href="#"
                className="text-secondary hover:text-secondary/80 underline underline-offset-4">
                {t("register_text_three")}
              </Link>
              {t("register_text_four")}
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-primary/20"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-2 bg-white text-primary/60 text-sm">
                {t("or_word")}
              </span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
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
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Register;
