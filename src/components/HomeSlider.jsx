"use client";

import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import 'swiper/css/pagination';
import "swiper/css/navigation";

// import "./styles.css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import Image from "next/image";

const HomeSlider = () => {
  return (
    <div className="homeSlider container ">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        
      >
        <SwiperSlide className="">
          <div className="item">
            <Image
              src={"/Slider1.png"}
              height={514}
              width={13440}
              alt="slide1"
              
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider2.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider3.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider1.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider2.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider3.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider1.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider2.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider3.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider1.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider2.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="item">
            <Image
              src={"/Slider3.png"}
              height={514}
              width={13440}
              alt="slide1"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSlider;
