"use client";

import { useRouter } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import API from "@/shared/api";

// React icons
import { FaEyeSlash } from "react-icons/fa";
import { FaEye } from "react-icons/fa";

// i18-translations
import { useTranslations } from "next-intl";

interface ValidType {
  (userName: string, userEmail: string, userPassword: string): string[];
}

interface SuccessRequest {
  statusCode: number;
  message: string;
  data: {
    fullname: string;
    email: string;
    id: string;
  };
}

export const SignUpForm = () => {
  const t = useTranslations("SignUp");

  const [type, setType] = useState(true);
  const [loading, setLoading] = useState(false);

  const focusRef = useRef<HTMLInputElement | null>(null);

  const [errors, setErrors] = useState<string[]>([]);
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validation: ValidType = (userFullname, userEmail, userPassword) => {
    const errorList: string[] = [];

    if (userFullname.length > 30) {
      errorList.push(t("error_fullname_length_one"));
    }

    if (userFullname.length < 5) {
      errorList.push(t("error_fullname_length_two"));
    }

    if (!userFullname) {
      errorList.push(t("error_fullname_existance"));
    }

    if (typeof userFullname !== "string") {
      errorList.push(t("error_fullname_type"));
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      errorList.push(t("error_email_correction"));
    }

    if (userEmail.length > 30) {
      errorList.push(t("error_email_length_one"));
    }

    if (userEmail.length < 5) {
      errorList.push(t("error_email_length_two"));
    }

    if (!userEmail) {
      errorList.push(t("error_email_existance"));
    }

    if (typeof userEmail !== "string") {
      errorList.push(t("error_email_type"));
    }

    if (
      !/[A-Z]/.test(userPassword) &&
      !/[a-z]/.test(userPassword) &&
      !/[0-9]/.test(userPassword) &&
      !/[\W_]/.test(userPassword)
    ) {
      errorList.push(t("error_password_strongness"));
    }

    if (userPassword.length > 30) {
      errorList.push(t("error_password_strongness"));
    }

    if (userPassword.length < 5) {
      errorList.push(t("error_password_length"));
    }

    if (!userPassword) {
      errorList.push(t("error_password_existance"));
    }

    if (typeof userPassword !== "string") {
      errorList.push(t("error_password_type"));
    }

    return errorList;
  };

  useEffect(() => {
    if (focusRef.current) {
      focusRef.current.focus();
    }
  }, []);

  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    const validationErrors = validation(fullname, email, password);

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const response = await API.post<SuccessRequest>(
        "auth/register",
        { fullname, email, password },
        {
          headers: {
            "Content-Type": "Application/json",
          },
        }
      );

      if (response.data.statusCode == 201) {
        router.push("/login");
      }
    } catch (error) {
      if (
        (error as { response: { statusCode: number } })?.response?.statusCode ==
        400
      ) {
        setErrors([t("error")]);
      }

      setErrors([t("error")]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form
        className="flex flex-col items-start justify-center gap-5 mt-[21px]"
        onSubmit={handleSubmit}
      >
        <input
          ref={focusRef}
          value={fullname}
          onChange={(e) => setFullname(e.target.value)}
          className="
                outline-none transition duration-150 focus:border-green-500
                py-[8px] px-3 border w-full text-[16px] font-thin 
              "
          type="text"
          placeholder={t("name")}
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="
                outline-none transition duration-150 focus:border-green-500
                py-[8px] px-3 border w-full text-[16px] font-thin 
              "
          type="email"
          placeholder={t("email")}
        />
        <div className="relative w-full">
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              outline-none transition duration-150 focus:border-green-500
              py-[8px] px-3 border w-full text-[16px] font-thin 
            "
            type={type ? "password" : "text"}
            placeholder={t("password")}
          />
          {password && (
            <span
              onClick={() => setType(!type)}
              className="absolute top-[35%] right-3 flex items-center cursor-pointer"
            >
              {type ? <FaEyeSlash /> : <FaEye />}
            </span>
          )}
        </div>
        {errors.length > 0 && (
          <div className="text-red-500 text-sm">
            {errors.map((err, index) => (
              <p key={index}>• {err}</p>
            ))}
          </div>
        )}
        {/* <div className="flex flex-col items-start gap-3 mb-4">
          <div className="flex items-start justify-center gap-2">
            <input
              checked={projectsNotification}
              onChange={(e) => setProjectsNotify(e.target.checked)}
              type="checkbox"
              className="mt-1"
            />
            <p className="text-[14px]">
              Har hafta tanlab olingan loyihalarning aralashmasini va ba`zi bir
              SmartStart yangiliklarini yuboring.
            </p>
          </div>
          <div className="flex items-start justify-center gap-2">
            <input
              checked={researchNotification}
              onChange={(e) => setResearchNotify(e.target.checked)}
              type="checkbox"
              className="mt-1"
            />
            <p className="text-[14px]">
              SmartStart tadqiqotida ishtirok etishim haqida menga bog`laning.
            </p>
          </div>
        </div> */}
        <button
          type="submit"
          disabled={loading || !fullname || !email || !password}
          className={`
            w-full text-white py-2 mt-2
            ${
              loading || !fullname || !email || !password
                ? "bg-gray-200 cursor-not-allowed"
                : "bg-[#028858] hover:bg-[#015738]"
            }  
          `}
        >
          {loading ? t("loading") : t("create_account")}
        </button>
      </form>
    </div>
  );
};
