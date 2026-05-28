"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/scrollbar";

import { Navigation } from "swiper/modules";
import ProductItem from "./ProductItem";

const ProductSlider = () => {
  return (
    <div className="productslider my-10 ">
      <Swiper
        slidesPerView={6}
        spaceBetween={5}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >
        <SwiperSlide className="py-3 px-1">
          <ProductItem />
        </SwiperSlide >
         <SwiperSlide className="py-3 px-1">
          <ProductItem />
        </SwiperSlide >
         <SwiperSlide className="py-3 px-1">
          <ProductItem />
        </SwiperSlide >
         <SwiperSlide className="py-3 px-1">
          <ProductItem />
        </SwiperSlide >
         <SwiperSlide className="py-3 px-1">
          <ProductItem />
        </SwiperSlide >
         <SwiperSlide className="py-3 px-1">
          <ProductItem />
        </SwiperSlide >
         <SwiperSlide className="py-3 px-1">
          <ProductItem />
        </SwiperSlide >

        
        
      </Swiper>
    </div>
  );
};

export default ProductSlider;
