import { useTranslations } from "next-intl";
import React from "react";
import { FiClock, FiBook, FiMail } from "react-icons/fi";

export const PublishingProject = () => {
  const t = useTranslations("PublishingProject");
  return (
    <div className="flex flex-col items-center max-w-4xl mx-auto p-6">
      {/* Заголовок с иконкой */}
      <div className="flex items-center gap-3 mb-8">
        <FiBook className="text-primary text-4xl" />
        <h1 className="text-4xl font-medium text-primary">
          {t("project_approval")}
        </h1>
      </div>

      {/* Карточка статуса */}
      <div className="w-full bg-primary/5 rounded-xl p-6 border border-primary/20 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="bg-primary/10 p-4 rounded-full">
            <FiClock className="text-primary text-3xl" />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-xl font-medium text-primary mb-2">
              {t("project_state")}
            </h2>
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
              <span className="px-4 py-2 bg-white text-primary border border-primary rounded-full font-medium inline-flex items-center gap-2">
                <FiClock /> {t("is_pending")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Информационный блок */}
      <div className="bg-white rounded-xl p-6 border border-primary/20 w-full mb-8">
        <div className="flex items-start gap-4">
          <div className="bg-primary/10 p-2 rounded-full mt-1">
            <FiMail className="text-primary text-xl" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-primary mb-2">
              {t("next_actions")}
            </h3>
            <p className="text-primary/80 leading-relaxed">
              {t("admin_notes")}
            </p>
            <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/10">
              <p className="text-primary font-medium">{t("notice")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Прогресс-бар */}
      <div className="w-full mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-primary/80">{t("evaluation_status")}</span>
          <span className="text-primary font-medium">65%</span>
        </div>
        <div className="w-full bg-primary/10 rounded-full h-2 overflow-hidden">
          <div
            className="bg-secondary h-full rounded-full"
            style={{ width: "65%" }}
          ></div>
        </div>
      </div>
    </div>
  );
};
