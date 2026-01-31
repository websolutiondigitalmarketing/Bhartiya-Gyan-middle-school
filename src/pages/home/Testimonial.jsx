import React from 'react'
import SliderTestimonial from '../../component/slidercomponent/SliderTestimonial'
import { Link } from "react-router-dom";


const Testimonial = () => {
    return (
        <>

            <section className="testimonial-sec sec-space-bottom">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="sec-title text-center">
                                <span className="sub-title" style={{textTransform:"capitalize", marginTop:"30px"}}>Testimonial</span>
                                <h2 className="h2-title">See What Our Client Says</h2>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="testimonial-slider-wp wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                    <div className="container-fluid">
                        <div className="swiper testimonial-slider">
                            <div className="">
                                <SliderTestimonial />
                            </div>
                        </div>

                    </div>
                </div>
            </section>


        </>
    )
}

export default Testimonial