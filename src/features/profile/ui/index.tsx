"use client";
import { useState } from "react";
import ProfileDropDown from "./ProfileDropDown";
import Link from "next/link";
import { authStore } from "@/features/auth/model";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";

export const Profile = observer(() => {
  const t = useTranslations("Profile");
  const { user, isLoading, isAuthenticated } = authStore;

  const [isProfileDropDownOpen, setProfileDropDownOpen] = useState(false);

  if (isLoading) {
    return (
      <div>
        <svg
          className="mr-3 -ml-1 size-7 animate-spin text-primary"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx={12}
            cy={12}
            r={10}
            stroke="currentColor"
            strokeWidth={4}
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative">
      {isAuthenticated ? (
        <>
          <div
            className="w-10 h-10 rounded-md flex items-center justify-center bg-white border-2 border-primary text-primary font-bold cursor-pointer select-none transition-transform shadow-sm hover:shadow-md hover:bg-secondary hover:text-white"
            onClick={() => setProfileDropDownOpen((prev) => !prev)}>
            {user?.fullname?.slice(0, 1).toUpperCase()}
          </div>

          {isProfileDropDownOpen && <ProfileDropDown />}
        </>
      ) : (
        <Link
          href="/login"
          className="shrink-0 text-gray-700 hover:underline text-sm md:text-base">
          {t("login")}
        </Link>
      )}
    </div>
  );
});
