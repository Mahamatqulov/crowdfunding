"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import React from "react";
import { useLocale } from "next-intl";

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

const cards: Card[] = [
  {
    id: 1,
    title: {
      uz: "Yangi Texnologiyalar Konferensiyasi Toshkentda",
      ru: "Конференция новых технологий в Ташкенте",
      en: "New Technologies Conference in Tashkent",
    },
    description: {
      uz: "Xalqaro miqyosdagi texnologiya konferensiyasi kelgusi oy Toshkentda bo'lib o'tadi. Batafsil ma'lumotlar saytimizda.",
      ru: "Международная технологическая конференция пройдет в Ташкенте в следующем месяце. Подробности на нашем сайте.",
      en: "An international technology conference will be held in Tashkent next month. Details on our website.",
    },
    imageUrl: "https://picsum.photos/id/1018/800/600",
  },
  {
    id: 2,
    title: {
      uz: "Yashil Energiya Loyihasi Boshlanishi",
      ru: "Старт проекта Зеленой Энергии",
      en: "Green Energy Project Launch",
    },
    description: {
      uz: "O'zbekistonda quyosh energiyasidan foydalanishni kengaytirish bo'yicha yangi loyiha ishga tushirildi.",
      ru: "В Узбекистане запущен новый проект по расширению использования солнечной энергии.",
      en: "A new project to expand solar energy use has been launched in Uzbekistan.",
    },
    imageUrl: "https://picsum.photos/id/106/800/600",
  },
  {
    id: 3,
    title: {
      uz: "Sport Olamidagi Yangiliklar",
      ru: "Новости спортивного мира",
      en: "Sports World News",
    },
    description: {
      uz: "O'zbekiston terma jamoasi xalqaro turnirda g'alaba qozondi. Batafsil yangiliklar...",
      ru: "Сборная Узбекистана одержала победу на международном турнире. Подробности...",
      en: "Uzbekistan national team won victory at international tournament. Details...",
    },
    imageUrl: "https://picsum.photos/id/392/800/600",
  },
  {
    id: 4,
    title: {
      uz: "Madaniyat Festivali",
      ru: "Фестиваль культуры",
      en: "Culture Festival",
    },
    description: {
      uz: "Xalqaro madaniyat festivali Samarqand shahrida o'tkazilmoqda. Barcha tadbirlar bepul.",
      ru: "Международный культурный фестиваль проходит в Самарканде. Все мероприятия бесплатные.",
      en: "International culture festival is being held in Samarkand. All events are free.",
    },
    imageUrl: "https://picsum.photos/id/1033/800/600",
  },
  {
    id: 5,
    title: {
      uz: "Tibbiyot Sohasidagi Yangi Kashfiyot",
      ru: "Новое медицинское открытие",
      en: "New Medical Discovery",
    },
    description: {
      uz: "O'zbekistonlik olimlar yangi tibbiy usulni ishlab chiqdilar. Batafsil...",
      ru: "Узбекские ученые разработали новый медицинский метод. Подробнее...",
      en: "Uzbek scientists have developed new medical method. Read more...",
    },
    imageUrl: "https://picsum.photos/id/306/800/600",
  },
];

const NewsPageDetails = () => {
  const params = useParams();
  const id = Number(params.id);

  const lang = useLocale() as "uz" | "ru" | "en";

  const card = cards.find((item) => item.id === id);

  if (!card) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-700 text-xl">
        Card not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white">
      <div className="container max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col items-center justify-center gap-8">
          <button
            onClick={() => window.history.back()}
            className="mr-auto inline-flex items-center px-4 py-2 bg-primary text-white text-sm font-medium rounded hover:bg-[#005f6b] transition">
            ← Back to News
          </button>
          <div className="w-full bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200">
            <div className="relative w-full h-[300px] sm:h-[400px]">
              <Image
                src={card.imageUrl}
                alt={card.title[lang]}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="p-8 space-y-4">
              <span className="text-md text-white bg-primary/80 p-1 rounded-md">
                25.05.2025
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-primary">
                {card.title[lang]}
              </h1>

              <p className="text-gray-700 text-lg leading-relaxed">
                {card.description[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPageDetails;
