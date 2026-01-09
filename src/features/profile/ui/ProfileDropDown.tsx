import Link from "next/link";
import React from "react";
import { GoPlus } from "react-icons/go";
import { authStore } from "@/features/auth/model";
import { useTranslations } from "next-intl";

const ProfileDropDown = () => {
  const t = useTranslations("ProfileDropDown");

  return (
    <article className="absolute top-20 right-0 md:right-4 z-40 w-80 md:w-96 bg-white rounded-xl shadow-2xl border border-primary/10 overflow-hidden">
      <div className="p-6 space-y-8">
        <div className="space-y-6 w-76">
          <h3 className="text-xs font-bold text-primary/80 uppercase tracking-wide">
            {t("account")}
          </h3>
          <ul className="space-y-4 text-primary">
            <Link href="/start" className="flex items-center gap-4 group">
              <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-secondary/20 transition-colors">
                <GoPlus className="w-5 h-5" />
              </div>
              <span className="text-primary group-hover:text-secondary transition-colors">
                {t("create_new_project")}
              </span>
            </Link>
            {[t("my_projects"), t("profile"), t("saved_projects")].map(
              (item) => (
                <li
                  key={item}
                  className="cursor-pointer hover:text-secondary transition-colors"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Logout Button */}
        <button
          onClick={() => authStore.logout()}
          className="w-full py-3 px-6 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary/20 transition-colors font-medium"
        >
          {t("logout")}
        </button>
      </div>
    </article>
  );
};

export default ProfileDropDown;
