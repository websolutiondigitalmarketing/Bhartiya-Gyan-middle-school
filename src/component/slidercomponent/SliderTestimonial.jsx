import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';

import { Link } from "react-router-dom";


export default function SliderTestimonial() {
    return (
        <>
            <Swiper
                slidesPerView={1}
                spaceBetween={10}

                autoplay={{
                    delay: 1500,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    '@0.00': {
                        slidesPerView: 1,
                        spaceBetween: 10,
                    },
                    '@0.75': {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    '@1.00': {
                        slidesPerView: 2,
                        spaceBetween: 40,
                    },
                    '@1.50': {
                        slidesPerView: 2,
                        spaceBetween: 50,
                    },
                }}
                modules={[Autoplay]}
                className="mySwiper"
            >

                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="testimonial-box">
                            <span className="quote-icon"><img width={33} height={24} src="assets/images/quote-icon.svg" alt="Quote" /></span>
                            <div className="client-image-title-wp">
                                <div className="client-image">
                                    <img src="assets/bb/profile.png" width={80} height={80} alt="Testimonial Image" />
                                </div>
                                <div className="client-info">
                                    <h4 className="h4-title">Mr. Prakash Mishra</h4>
                                    <span className="client-profession">Our Student</span>
                                    <div className="star-group">
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                    </div>
                                </div>
                            </div>
                            <div className="client-review-text">
                                <p>It is a location where students may focus on their studies without interruptions. To provide high-quality instruction, the school has top-notch facilities. In addition, the school engages the kids in both indoor and outdoor games to promote their overall growth. </p>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="testimonial-box">
                            <span className="quote-icon"><img width={33} height={24} src="assets/images/quote-icon.svg" alt="Quote" /></span>
                            <div className="client-image-title-wp">
                                <div className="client-image">
                                    <img src="assets/bb/profile.png" width={80} height={80} alt="Testimonial Image" />
                                </div>
                                <div className="client-info">
                                    <h4 className="h4-title"> Mr. Vivek Singh</h4>
                                    <span className="client-profession">Our Student</span>
                                    <div className="star-group">
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                    </div>
                                </div>
                            </div>
                            <div className="client-review-text">
                                <p>This location is serene and extremely near to nature. You will be a lover of the campus and the vegetation if you visit this location. Everything is amazing, including the gardens and the infrastructure. Additional amenities are also offered, such as a sizable cricket field and courts for badminton and volleyball.</p>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="testimonial-box">
                            <span className="quote-icon"><img width={33} height={24} src="assets/images/quote-icon.svg" alt="Quote" /></span>
                            <div className="client-image-title-wp">
                                <div className="client-image">
                                    <img src="assets/bb/profile.png" width={80} height={80} alt="Testimonial Image" />
                                </div>
                                <div className="client-info">
                                    <h4 className="h4-title"> Mr. Arijit Kumar</h4>
                                    <span className="client-profession">Our Student</span>
                                    <div className="star-group">
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                    </div>
                                </div>
                            </div>
                            <div className="client-review-text">
                                <p>One of Satna's top schools for children Such a lovely and novel setting for children's development. Nothing compares to the rattafication method, which emphasizes concept comprehension. Teachers put in a lot of effort. </p>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide">
                        <div className="testimonial-box">
                            <span className="quote-icon"><img width={33} height={24} src="assets/images/quote-icon.svg" alt="Quote" /></span>
                            <div className="client-image-title-wp">
                                <div className="client-image">
                                    <img src="assets/bb/profile.png" width={80} height={80} alt="Testimonial Image" />
                                </div>
                                <div className="client-info">
                                    <h4 className="h4-title">Pooja Tiwari</h4>
                                    <span className="client-profession">Our Student</span>
                                    <div className="star-group">
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                        <i className="fa-solid fa-star" />
                                    </div>
                                </div>
                            </div>
                            <div className="client-review-text">
                                <p>It is an excellent school for young talent, and its emphasis on pupils' holistic development is its strongest feature.</p>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
               




            </Swiper>
        </>
    );
}
