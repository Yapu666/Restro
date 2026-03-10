"use client";
import React from "react";

function About() {
    return (
        <div className="container">
       

            {/* About Section */}
            <section id="about" className=" mx-auto m-50 border-none">
                <div className="flex flex-col sm:h-auto sm:flex-row">
                    <div className="w-4/12 flex justify-center flex-col">
                        <h2 className="text-orange-500 about-line ">About us</h2>
                        <h2 className="text-2xl font-bold">We Leave A Delicious Memory For You</h2>
                        <p>
                            Arul's Cafe is one of the best restaurant HTML templates with Bootstrap CSS framework.
                            You can download and feel free to use this website template.
                        </p>
                    </div>

                    {/* Images Section */}
                    <div className="abtpic flex justify-evenly w-8/12 ">
                        <img src="https://www.foodandwine.com/thmb/eAleG5aGQtPlSkaQ15KrwHvjAZk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/6-Vital-Canadian-Restaurants-FT-4-MAG1223-02cac008b2a443428cec874ac6339c36.jpg" alt="Restaurant plates"/>
                        <img src="https://www.foodandwine.com/thmb/eAleG5aGQtPlSkaQ15KrwHvjAZk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/6-Vital-Canadian-Restaurants-FT-4-MAG1223-02cac008b2a443428cec874ac6339c36.jpg" alt="Restaurant plates"/>
                        <img src="https://www.foodandwine.com/thmb/eAleG5aGQtPlSkaQ15KrwHvjAZk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/6-Vital-Canadian-Restaurants-FT-4-MAG1223-02cac008b2a443428cec874ac6339c36.jpg" alt="Restaurant plates"/>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;
