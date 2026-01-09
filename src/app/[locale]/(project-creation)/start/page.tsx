"use client";

import React, { useRef } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";

// Import Swiper styles
import "swiper/css";

import {
  AddSubcategory,
  CreateProject,
  PublishingProject,
  FundingGoal,
  About,
} from "@/features/project/create";
import { observer } from "mobx-react-lite";

const StartProject = observer(() => {
  const swiperRef = useRef<SwiperCore | null>(null);

  return (
    <Swiper
      slidesPerView={1}
      onSwiper={(swiper) => (swiperRef.current = swiper)}
      allowTouchMove={false}>
      <SwiperSlide>
        <CreateProject />
      </SwiperSlide>

      <SwiperSlide>
        <AddSubcategory />
      </SwiperSlide>

      <SwiperSlide>
        <FundingGoal />
      </SwiperSlide>

      <SwiperSlide>
        <About />
      </SwiperSlide>

      <SwiperSlide>
        <PublishingProject />
      </SwiperSlide>
    </Swiper>
  );
});

export default StartProject;
