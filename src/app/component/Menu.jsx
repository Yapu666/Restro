"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Menu() {
  return (
    <section id="menu">
      <div className="container mx-auto px-4">
        {/* Menu Heading */}
        <div className="flex flex-col items-center text-center p-4">
          <h2 className="text-3xl font-bold">Our Menu</h2>
          <p className="text-gray-600 text-2xl mt-2">Delicious Items</p>
        </div>
        {/* 🍔 Foods Section */}
        <div id="foods" className="my-8">
          <h3 className="text-center text-2xl font-semibold mb-4">Foods</h3>
          <Swiper
            modules={[Navigation, Pagination]}
            loop={true}
            pagination={{ clickable: true }}
            navigation
            spaceBetween={30}
            slidesPerView={4}
            centeredSlides={false}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="h-96"
          >
            {[
              {
                name: "Pizza",
                img: "https://assets.surlatable.com/m/15a89c2d9c6c1345/72_dpi_webp-REC-283110_Pizza.jpg",
              },
              {
                name: "Burger",
                img: "https://upload.wikimedia.org/wikipedia/commons/0/0b/RedDot_Burger.jpg",
              },
              {
                name: "Pasta",
                img: "https://www.spicebangla.com/wp-content/uploads/2024/08/Spicy-Pasta-recipe-optimised-scaled.webp",
              },
              {
                name: "Grilled Chicken",
                img: "https://hips.hearstapps.com/hmg-prod/images/grilled-chicken-breast-index-6626cdb057b5b.jpg?crop=0.503xw:1.00xh;0.249xw,0&resize=1200:*",
              },
              {
                name: "Sushi",
                img: "https://www.heinens.com/content/uploads/2023/06/Tuna-Sushi-Rolls-800x550-1.jpg",
              },
            ].map((item, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-center bg-white rounded-lg shadow-lg overflow-hidden">
                  <a href={item.img} target="_blank" rel="noopener noreferrer">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-72 object-cover rounded-t-lg hover:scale-110 transition-transform duration-300 ease-in-out"
                    />
                  </a>
                  <p className="text-center text-lg font-semibold p-2">{item.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* 🍰 Desserts Section */}
        <div id="desserts" className="my-8">
          <h3 className="text-center text-2xl font-semibold mb-4">Desserts</h3>
          <Swiper
            modules={[Navigation, Pagination]}
            loop={true}
            pagination={{ clickable: true }}
            navigation
            spaceBetween={30}
            slidesPerView={4}
            centeredSlides={false}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="h-96"
          >
            {[
              {
                name: "Chocolate Cake",
                img: "https://sallysbakingaddiction.com/wp-content/uploads/2013/04/triple-chocolate-cake-4.jpg",
              },
              {
                name: "Strawberry Cake",
                img: "https://www.lemonblossoms.com/wp-content/uploads/2021/07/Strawberry-Cake-S1-500x500.jpg",
              },
              {
                name: "Blueberry Cheesecake",
                img: "https://www.allrecipes.com/thmb/1exH_x42QpzHPKFN8a8l6CouCuo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/7358-melt-in-your-mouth-blueberry-cake-ddmfs-0595-3x4-hero-9ce903d39b2344409cd68ad8eb81173f.jpg",
              },
              {
                name: "Vanilla Delight",
                img: "https://www.claprecipes.com/wp-content/uploads/2025/02/Vanilla-Caramel-Delight-Cake-with-Whipped-Cream-Raspberries.png.webp",
              },
              {
                name: "Tiramisu",
                img: "https://addictedtodates.com/wp-content/uploads/2023/09/vegan-tiramisu-500x375.jpg",
              },
            ].map((item, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-center bg-white rounded-lg shadow-lg overflow-hidden">
                  <a href={item.img} target="_blank" rel="noopener noreferrer">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-full h-72 object-cover rounded-t-lg hover:scale-110 transition-transform duration-300 ease-in-out"
                    />
                  </a>
                  <p className="text-center text-lg font-semibold p-2">{item.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      

        {/* 🍹 Drinks Section */}
        <div id="drinks" className="my-8">
          <h3 className="text-center text-2xl font-semibold mb-4">Drinks</h3>
          <Swiper
            modules={[Navigation, Pagination]}
            loop={true}
            pagination={{ clickable: true }}
            navigation
            spaceBetween={30}
            slidesPerView={4}
            centeredSlides={false}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            className="h-96"
          >
            {[
              {
                name: "Lemonade",
                img: "https://i0.wp.com/thejoyfilledkitchen.com/wp-content/uploads/2021/04/Lemonade-2-2.jpg?resize=740%2C792&ssl=1",
              },
              {
                name: "Iced Coffee",
                img: "https://realfood.tesco.com/media/images/RFO-1400x919-IcedCoffee-76221116-2565-4103-9899-89571028018e-0-1400x919.jpg",
              },
              {
                name: "Mango Smoothie",
                img: "https://everylittlecrumb.com/wp-content/uploads/mangosmoothie-5.jpg",
              },
              {
                name: "Strawberry Milkshake",
                img: "https://www.unicornsinthekitchen.com/wp-content/uploads/2021/07/Strawberry-Milkshake-2.1200px-1-of-1.jpg",
              },
              {
                name: "Mojito",
                img: "https://cdn.loveandlemons.com/wp-content/uploads/2020/07/mojito.jpg",
              },
            ].map((item, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-center bg-white rounded-lg shadow-lg overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-72 object-cover rounded-t-lg hover:scale-110 transition-transform duration-300 ease-in-out"
                  />
                  <p className="text-center text-lg font-semibold p-2">{item.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Menu;
