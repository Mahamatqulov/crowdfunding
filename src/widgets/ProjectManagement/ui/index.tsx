"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { RiArrowRightSLine } from "react-icons/ri";

// i18-translations
import { useTranslations } from "next-intl";

interface Card {
  id: number;
  image: string;
  step: number;
  title: string;
  text: string;
  list: string[];
}

const fadeInVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
};

export const ProjectManagement = () => {
  const t = useTranslations("ProjectManagement");

  const cards: Card[] = [
    {
      id: 1,
      image: "/pm-step-1.svg",
      step: 1,
      title: t("card_one_title"),
      text: t("card_one_text"),
      list: [
        t("card_one_list.first_item"),
        t("card_one_list.third_item"),
        t("card_one_list.second_item"),
      ],
    },
    {
      id: 2,
      image: "/pm-step-2.svg",
      step: 2,
      title: t("card_two_title"),
      text: t("card_two_text"),
      list: [
        t("card_two_list.first_item"),
        t("card_two_list.third_item"),
        t("card_two_list.second_item"),
      ],
    },
    {
      id: 3,
      image: "/pm-step-3.svg",
      step: 3,
      title: t("card_three_title"),
      text: t("card_three_text"),
      list: [
        t("card_three_list.first_item"),
        t("card_three_list.third_item"),
        t("card_three_list.second_item"),
      ],
    },
  ];

  return (
    <section className="container mx-auto max-w-6xl py-20 px-4">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold text-primary text-center mb-16"
      >
        {t("general_title")}
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {cards.map((card, index) => (
          <motion.div
            key={`Step-${card.id}`}
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            custom={index}
            className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            whileHover={{ scale: 1.02 }}
          >
            <motion.div
              className="relative h-64 mb-6 overflow-hidden rounded-lg"
              whileHover={{ scale: 1.05 }}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-contain"
              />
            </motion.div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-secondary text-2xl font-bold me-1">
                  0{card.step}
                </span>
                <h2 className="text-xl font-semibold text-primary">
                  {card.title}
                </h2>
              </div>

              <p className="text-gray-600 leading-relaxed">{card.text}</p>
              <ul>
                {card.list.map((item, index) => (
                  <li key={index} className="text-gray-600">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center"
      >
        <button className="bg-secondary text-white px-8 py-4 rounded-xl font-semibold hover:bg-opacity-90 transition-all flex items-center gap-2">
          {t("cards_button")}
          <motion.span
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <RiArrowRightSLine className="text-xl" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
};
