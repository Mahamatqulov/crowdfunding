"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCreative } from "swiper/modules";
import { motion } from "framer-motion";
import Image from "next/image";

// Импорт стилей Swiper
import "swiper/css";
import "swiper/css/effect-creative";
import { useTranslations } from "next-intl";

const images = [
  "/hero-bg-1.jpg",
  "/hero-bg-2.jpg",
  "/hero-bg-3.jpg",
  "/hero-bg-4.jpg",
  "/hero-bg-5.jpg",
];

export default function Hero() {
  const t = useTranslations("Hero");
  return (
    <section className="relative h-[80vh] overflow-hidden">
      {/* Фоновый слайдер */}
      <div className="absolute inset-0 z-10">
        <Swiper
          modules={[Autoplay, EffectCreative]}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          effect={"creative"}
          creativeEffect={{
            prev: {
              translate: [0, 0, -400],
            },
            next: {
              translate: ["100%", 0, 0],
            },
          }}
          className=" w-full h-full ">
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="absolute inset-0 bg-black/30">
                <Image
                  src={img}
                  alt=""
                  fill
                  className="object-cover object-center"
                  priority={index === 0}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Контент поверх слайдера */}
      <div className="w-full mx-auto relative h-full flex items-center z-10 bg-primary/50 backdrop-blur-sm">
        <div className="w-full flex flex-col items-center text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl font-blenda">
            {t("title")} <br />
            <span className="text-secondary font-blenda">{t("subtitle")}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}>
            <button className="bg-secondary text-white px-8 py-4 text-xl rounded-xl hover:scale-105 transition-transform shadow-xl">
              Loyihangizni boshlang
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
