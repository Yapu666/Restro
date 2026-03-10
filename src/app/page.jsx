"use client"; 

import Link from "next/link";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Page = () => {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row h-screen">
        
        {/* Left Side */}
        <div className="w-full md:w-1/3 bg-orange-500 flex flex-col justify-center items-center p-10">
          <h1 className="text-white text-5xl font-bold text-center">Restrooo</h1>
          <h2 className="text-white text-2xl mt-4 text-center">The best experience</h2>
          <Link href="/reservation">
            <button className="mt-8 px-6 py-3 bg-white text-orange-500 text-lg font-semibold rounded-lg shadow-lg hover:bg-gray-200 transition">
              Make a reservation
            </button>
          </Link>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-2/3 h-full">
          <Swiper
            modules={[Navigation, Pagination]}
            loop={true}
            pagination={{ clickable: true }}
            navigation
            className="h-full w-full"
          >
            <SwiperSlide>
              <img
                className="w-full h-full object-cover"
                src="https://t3.ftcdn.net/jpg/03/24/73/92/360_F_324739203_keeq8udvv0P2h1MLYJ0GLSlTBagoXS48.jpg"
                alt="Restaurant Interior"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-full h-full object-cover"
                src="https://upload.wikimedia.org/wikipedia/commons/6/62/Barbieri_-_ViaSophia25668.jpg"
                alt="Fine Dining"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                className="w-full h-full object-cover"
                src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
                alt="Delicious Food"
              />
            </SwiperSlide>
          </Swiper>
        </div>
        
      </div>
    </div>
  );
};

export default Page;
