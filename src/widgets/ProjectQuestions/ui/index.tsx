import React from "react";
import FaqContainer from "./FaqContainer";

const faqData = [
  {
    question: "Kraudfanding nima?",
    answer:
      "Kraudfanding — bu ko‘plab odamlar tomonidan kichik mablag‘larni jalb qilish orqali mablag‘ yig‘ish usuli.",
  },
  {
    question: "Mukofot nima?",
    answer:
      "Mukofot — bu homiylarning loyiha qo‘llab-quvvatlashi evaziga oladigan sovg‘a yoki minnatdorchilik ifodasi.",
  },
  {
    question: "«SmartStart» haqida",
    answer:
      "«SmartStart» — bu mualliflarga o‘z loyihalarini amalga oshirishda yordam beruvchi kraudfanding platformasi.",
  },
];

export const ProjectQuestions = () => {
  return (
    <div className="container mb-10 mx-auto max-w-6xl">
      <FaqContainer faqData={faqData} />
    </div>
  );
};
