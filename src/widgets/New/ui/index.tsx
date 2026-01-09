"use client";

import React from "react";
import CardContainer from "./Card";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import { useTranslations } from "next-intl";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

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

export const ProjectNews = () => {
  const t = useTranslations("News");

  return (
    <section className="container mx-auto pt-10 px-10 relative">
      <h2 className="text-4xl font-bold text-primary text-center my-6">
        {t("news")}
      </h2>

      <Swiper
        spaceBetween={10}
        modules={[Navigation, Pagination, Autoplay]}
        direction="horizontal"
        className="!pb-10"
        autoplay={{ delay: 5000 }}
        navigation={{
          nextEl: ".categories-next",
          prevEl: ".categories-prev",
        }}
        pagination={{
          el: ".news-pagination",
          type: "bullets",
          clickable: true,
          bulletClass: "news-bullet",
          bulletActiveClass: "news-bullet-active",
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 1.2 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id} className="py-4">
            <CardContainer card={card} />
          </SwiperSlide>
        ))}

        {/* Стрелки */}
        <div className="absolute -bottom-1  left-4 right-4 flex justify-center gap-20 pointer-events-none z-20">
          <button className="categories-prev pointer-events-auto cursor-pointer hover:bg-white backdrop-blur-sm p-2 rounded-full  hover:shadow-xl transition-all -translate-x-4">
            <IoIosArrowBack className="text-3xl text-primary hover:text-secondary" />
          </button>
          <button className="categories-next pointer-events-auto cursor-pointer hover:bg-white backdrop-blur-sm p-2 rounded-full  hover:shadow-xl transition-all translate-x-4">
            <IoIosArrowForward className="text-3xl text-primary hover:text-secondary" />
          </button>
        </div>

        {/* Пагинация */}
        <div className="news-pagination absolute bottom-1 left-1/2 -translate-x-1/2 flex justify-center gap-2 z-10 !h-4" />
      </Swiper>
    </section>
  );
};
