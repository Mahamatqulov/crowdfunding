import React from "react";
import FAQItem from "./FaqItem";

interface FAQContainerProps {
  faqData: { question: string; answer: string }[];
}

const FAQContainer: React.FC<FAQContainerProps> = ({ faqData }) => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-4xl font-bold text-primary text-center mb-6">
        Savollaringiz qoldimi?
      </h2>
      {faqData.map((item, index) => (
        <FAQItem key={index} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
};

export default FAQContainer;
