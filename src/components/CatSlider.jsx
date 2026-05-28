"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

const CatSlider = () => {
  return (
    <div className="py-4 mt-5">
      <div className="container">
        <Swiper
          slidesPerView={10}
          spaceBetween={20}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Navigation]}
          className="mySwiper"
        >
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image1.png"}
                  alt="category"
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Fruits & Vegetables
              </h4>
            </Link>
          </SwiperSlide>

          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image2.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Meats & Seafood
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image3.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Breaksfast & Dairy{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image4.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Breads & Bakery{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image5.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Beverages{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image6.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Frozen Foods{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image7.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Biscuits & Snacks{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image8.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Grocery & Staples{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image9.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Baby & Pregnancy{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image10.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Healthcare{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image1.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Fruits & Vegetables
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image2.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Meats & Seafood{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image3.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Breaksfast & Dairy{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image4.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Breads & Bakery{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image5.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Beverages{" "}
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white  p-3 w-full rounded-md  shadow-md flex items-center justify-center">
                <img
                  src={"/image6.png"}
                  alt="category"
                  width={66}
                  height={66}
                  className="transition group-hover:scale-[105%]"
                />
              </div>
              <h4 className="text-[15px] font-light text-center mt-3 text-gray-700 group-hover:text-primary">
                Frozen Foods{" "}
              </h4>
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default CatSlider;
