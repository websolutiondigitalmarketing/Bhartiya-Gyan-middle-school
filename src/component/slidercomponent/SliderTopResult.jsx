import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';

import { Link } from "react-router-dom";


export default function SliderTopResult() {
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
                        slidesPerView: 3,
                        spaceBetween: 20,
                    },
                }}
                modules={[Autoplay]}
                className="mySwiper"
            >

                <SwiperSlide>
                    <div className="swiper-slide" role="group" aria-label="5 / 9" data-swiper-slide-index={4} style={{ width: 356, marginRight: 24 }}>
                        <div className="instructor-box">
                            <div className="instructor-image-box">
                                <img src="assets/images/Instructor-image-5.jpg" width={416} height={500} alt="Professional Instructor Image" />
                            </div>
                            <div className="instructor-content-info">
                                <div className="instructor-text">
                                    <a href="instructor-detail.html" title="Donald Laplan">
                                        <h4 className="h4-title">Donald Laplan</h4>
                                    </a>
                                    <span className="instructor-profession">Instructor</span>
                                </div>
                                <div className="instructor-social-info">
                                    <div className="social-container">
                                        <div className="share-icon">
                                            <img src="assets/images/share-icon.svg" width={14} height={16} alt="Share Icon" />
                                        </div>
                                        <div className="social-icons">
                                            <a href="https://facebook.com/" title="Follow On Facebook" target="_blank" ><i className="fa-brands fa-facebook-f" /></a>
                                            <a href="https://instagram.com/" title="Follow On Instagram" target="_blank" ><i className="fa-brands fa-instagram" /></a>
                                            <a href="https://linkedin.com/" title="Follow On Linkedin" target="_blank" ><i className="fa-brands fa-linkedin-in" /></a>
                                            <a href="https://twitter.com/" title="Follow On Twitter" target="_blank" ><i className="fa-brands fa-x-twitter" /></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide" role="group" aria-label="6 / 9" data-swiper-slide-index={5} style={{ width: 356, marginRight: 24 }}>
                        <div className="instructor-box">
                            <div className="instructor-image-box">
                                <img src="assets/images/Instructor-image-6.jpg" width={416} height={500} alt="Professional Instructor Image" />
                            </div>
                            <div className="instructor-content-info">
                                <div className="instructor-text">
                                    <a href="instructor-detail.html" title="Nancy Dickens">
                                        <h4 className="h4-title">Nancy Dickens</h4>
                                    </a>
                                    <span className="instructor-profession">Instructor</span>
                                </div>
                                <div className="instructor-social-info">
                                    <div className="social-container">
                                        <div className="share-icon">
                                            <img src="assets/images/share-icon.svg" width={14} height={16} alt="Share Icon" />
                                        </div>
                                        <div className="social-icons">
                                            <a href="https://facebook.com/" title="Follow On Facebook" target="_blank" ><i className="fa-brands fa-facebook-f" /></a>
                                            <a href="https://instagram.com/" title="Follow On Instagram" target="_blank" ><i className="fa-brands fa-instagram" /></a>
                                            <a href="https://linkedin.com/" title="Follow On Linkedin" target="_blank" ><i className="fa-brands fa-linkedin-in" /></a>
                                            <a href="https://twitter.com/" title="Follow On Twitter" target="_blank" ><i className="fa-brands fa-x-twitter" /></a>
                                        </div>
                                    </div>
                                </div>
                            </div >
                        </div >
                    </div >
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide" role="group" aria-label="7 / 9" data-swiper-slide-index={6} style={{ width: 356, marginRight: 24 }}>
                        <div className="instructor-box">
                            <div className="instructor-image-box">
                                <img src="assets/images/Instructor-image-7.jpg" width={416} height={500} alt="Professional Instructor Image" />
                            </div>
                            <div className="instructor-content-info">
                                <div className="instructor-text">
                                    <a href="instructor-detail.html" title="Melvin Warner">
                                        <h4 className="h4-title">Melvin Warner</h4>
                                    </a>
                                    <span className="instructor-profession">Instructor</span>
                                </div>
                                <div className="instructor-social-info">
                                    <div className="social-container">
                                        <div className="share-icon">
                                            <img src="assets/images/share-icon.svg" width={14} height={16} alt="Share Icon" />
                                        </div>
                                        <div className="social-icons">
                                            <a href="https://facebook.com/" title="Follow On Facebook" target="_blank" ><i className="fa-brands fa-facebook-f" /></a>
                                            <a href="https://instagram.com/" title="Follow On Instagram" target="_blank" ><i className="fa-brands fa-instagram" /></a>
                                            <a href="https://linkedin.com/" title="Follow On Linkedin" target="_blank" ><i className="fa-brands fa-linkedin-in" /></a>
                                            <a href="https://twitter.com/" title="Follow On Twitter" target="_blank" ><i className="fa-brands fa-x-twitter" /></a>
                                        </div>
                                    </div>
                                </div >
                            </div >
                        </div >
                    </div >
                </SwiperSlide>
                <SwiperSlide>
                    <div className="swiper-slide" role="group" aria-label="8 / 9" data-swiper-slide-index={7} style={{ width: 356, marginRight: 24 }}>
                        <div className="instructor-box">
                            <div className="instructor-image-box">
                                <img src="assets/images/Instructor-image-8.jpg" width={416} height={500} alt="Professional Instructor Image" />
                            </div>
                            <div className="instructor-content-info">
                                <div className="instructor-text">
                                    <a href="instructor-detail.html" title="Harriet Graham">
                                        <h4 className="h4-title">Harriet Graham</h4>
                                    </a>
                                    <span className="instructor-profession">Instructor</span>
                                </div>
                                <div className="instructor-social-info">
                                    <div className="social-container">
                                        <div className="share-icon">
                                            <img src="assets/images/share-icon.svg" width={14} height={16} alt="Share Icon" />
                                        </div>
                                        <div className="social-icons">
                                            <a href="https://facebook.com/" title="Follow On Facebook" target="_blank" ><i className="fa-brands fa-facebook-f" /></a>
                                            <a href="https://instagram.com/" title="Follow On Instagram" target="_blank" ><i className="fa-brands fa-instagram" /></a>
                                            <a href="https://linkedin.com/" title="Follow On Linkedin" target="_blank" ><i className="fa-brands fa-linkedin-in" /></a>
                                            <a href="https://twitter.com/" title="Follow On Twitter" target="_blank" ><i className="fa-brands fa-x-twitter" /></a>
                                        </div>
                                    </div>
                                </div >
                            </div >
                        </div >
                    </div >
                </SwiperSlide>





            </Swiper>
        </>
    );
}
