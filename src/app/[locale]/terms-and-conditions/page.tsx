import { useTranslations } from "next-intl";
import React from "react";

const TermAndConditions = () => {
  const t = useTranslations("TermsAndConditions");

  return (
    <div className="max-w-4xl mx-auto p-6 my-2 bg-white rounded-2xl shadow-md text-gray-800 leading-relaxed space-y-6">
      <h1 className="text-2xl font-bold text-center mb-4">
        {t("main_heading")}
      </h1>

      <section>
        <h2 className="text-xl font-semibold mb-2">{t("first.heading")}</h2>
        <p>{t("first.first")}</p>
        <p>{t("first.second")}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">{t("second.heading")}</h2>
        <p>{t("second.first")}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">{t("third.heading")}</h2>
        <p>{t("third.first")}</p>
        <p>{t("third.second")}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">{t("fourth.heading")}</h2>
        <p>{t("fourth.first")}</p>
        <p>{t("fourth.second")}</p>
        <p>{t("fourth.third")}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">{t("fifth.heading")}</h2>
        <p>{t("fifth.first")}</p>
        <p>{t("fifth.second")}</p>
        <p>{t("fifth.third")}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">{t("sixth.heading")}</h2>
        <p>{t("sixth.first")}</p>
      </section>
    </div>
  );
};

export default TermAndConditions;
