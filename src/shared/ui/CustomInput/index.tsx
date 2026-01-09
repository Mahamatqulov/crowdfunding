"use client";

import React, { useState } from "react";

const CustomInput = () => {
  const [search, setSearch] = useState("");

  return (
    <div
      className="
        w-full flex items-center rounded-lg border border-gray-300 bg-white text-gray-700 
        shadow-xl px-3 py-3 sm:mb-2 md:mb-0
      ">
      <svg
        className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-black"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M21 21l-4.35-4.35M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"
        />
      </svg>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="Loyihalar, yaratuvchilar va kategoriyalarni qidiring"
        className="
          w-full ml-2 sm:ml-3 text-xs sm:text-sm md:text-base focus:outline-none
        "
      />

      {search && (
        <button
          onClick={() => setSearch("")}
          className="text-gray-500 hover:text-black ml-2 sm:ml-3">
          ✖
        </button>
      )}
    </div>
  );
};

export default CustomInput;
