import React from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

interface Card {
  id: number;
  title: {
    uz: string;
    ru: string;
    en: string;
  };
  description: {
    uz: string;
    ru: string;
    en: string;
  };
  imageUrl: string;
}

const CardContainer = ({ card }: { card: Card }) => {
  const lang = useLocale() as "uz" | "ru" | "en";

  const t = useTranslations("News");

  const router = useRouter();

  return (
    <div className="min-h-[580px] flex flex-col bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 transition-transform hover:scale-[1.02]">
      <Image
        src={card.imageUrl}
        alt={card.title[lang]}
        width={600}
        height={600}
        className="object-cover aspect-video"
      />

      <div className="h-full flex-grow p-6 pt-3 flex flex-col items-start justify-start gap-4 text-black">
        <div>
          <span className="text-sm text-white bg-primary/80 p-1 rounded-md">
            25.05.2025
          </span>
          <h3 className="relative mt-1 text-2xl font-bold text-primary">
            {card.title[lang]}
          </h3>
        </div>
        <p className="h-full flex-grow text-black text-base leading-relaxed">
          {card.description[lang]}
        </p>
        <button
          onClick={() => router.push(`news/${card.id}`)}
          className="mt-4 inline-block px-5 py-2 rounded-md font-semibold text-white bg-[#FF6B35] hover:bg-[#e25c28] transition">
          {t("in_details")}
        </button>
      </div>
    </div>
  );
};

export default CardContainer;
