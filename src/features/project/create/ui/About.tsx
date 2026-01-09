"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiLoader } from "react-icons/fi";
import { BsFillLightbulbFill } from "react-icons/bs";
import { useSwiper } from "swiper/react";
import dynamic from "next/dynamic";

// Динамический импорт ReactQuill (только для клиентской стороны)
const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[400px] p-4 bg-gray-100 rounded-lg flex items-center justify-center">
      <p className="text-primary">Редактор загружается...</p>
    </div>
  ),
});

// Импорт стилей для ReactQuill
import "react-quill/dist/quill.snow.css";
import { observer } from "mobx-react-lite";
import { createProjectStore } from "../model";

export const About = observer(() => {
  const { about, setAbout } = createProjectStore;
  const [loading, setLoading] = useState(false);
  const swiper = useSwiper();

  // Модули и настройки для редактора
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      [
        "blockquote",
        "code-block",
        {
          align: ["", "center", "right", "justify"],
        },
      ],
      ["link", "image"],
      ["clean"],
    ],
    clipboard: {
      matchVisual: false,
    },
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "blockquote",
    "code-block",
    "align",
    "link",
    "image",
  ];

  const handleFinalSubmit = () => {
    setLoading(true);

    // Здесь будет ваша логика отправки данных
    setTimeout(() => {
      setLoading(false);
      alert("Проект успешно создан!");
      swiper.slideNext();
    }, 1500);
  };

  return (
    <div className="swiper-slide mt-4  flex flex-col items-start justify-start py-12 px-4 sm:px-8">
      {/* Progress Bar */}
      <div className="w-full max-w-2xl mx-auto mb-8">
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-primary/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary transition-all duration-500"
              style={{ width: "100%" }}
            />
          </div>
          <span className="text-sm font-medium text-primary">4 / 4</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto w-full">
        {/* Header Section */}
        <motion.div
          className="text-center space-y-6 mb-12 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            {"Loyihangiz haqida batafsil ma'lumot"}
          </h2>
          <p className="text-xl text-primary/70">
            {
              "To'liq tavsif, rivojlanish jarayoni va qo'shimcha materiallar qo'shing"
            }
          </p>
        </motion.div>

        {/* Editor Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl shadow-lg border border-primary/20 ">
          <ReactQuill
            value={about}
            onChange={setAbout}
            modules={modules}
            formats={formats}
            placeholder="Loyihangiz haqida batafsil ma'lumot yozing..."
            className="min-h-[400px] relative"
            theme="snow"
          />
        </motion.div>

        {/* Tips Section */}
        <motion.div
          className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}>
          <div className="flex items-start gap-3">
            <BsFillLightbulbFill className="flex-shrink-0 text-blue-600 mt-1" />
            <div className="text-sm text-blue-700">
              <p className="font-medium">
                Yaxshi tavsif yozish uchun maslahatlar:
              </p>
              <ul className="list-disc pl-4 mt-2 space-y-1">
                <li>Loyihangizning asosiy maqsadini tushuntiring</li>
                <li>Moliyalashtirishga nima ketishini batafsil bayon eting</li>
                <li>Mukofotlarni jozibador qiling</li>
                <li>{"Rasmlar va videolar qo`shing"}</li>
                <li>{"Rivojlanish jarayoni haqida ma`lumot bering"}</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-primary/20 my-10" />

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <motion.button
            onClick={() => swiper.slidePrev()}
            className="flex items-center gap-2 text-primary/70 hover:text-primary transition-colors"
            whileHover={{ x: -5 }}>
            <FiChevronLeft className="text-secondary" />
            Orqaga - Moliyalashtirish
          </motion.button>

          <motion.button
            onClick={handleFinalSubmit}
            disabled={loading}
            whileHover={loading ? {} : { scale: 1.05 }}
            whileTap={loading ? {} : { scale: 0.95 }}
            className={`px-8 py-3 rounded-xl font-medium transition-all ${
              loading
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-secondary text-white hover:bg-secondary/90"
            }`}>
            {loading ? (
              <FiLoader className="animate-spin mx-auto" />
            ) : (
              "Loyihani Yakunlash"
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
});
