import React from 'react'
import { Link } from "react-router-dom";


const HomeGallery = () => {
    return (
        <>
            <section className="academics-programs-sec sec-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="sec-title text-center">
                                <span className="sub-title" style={{textTransform:"capitalize", marginTop:"-90px"}}>Academics Programs</span>
                                <h2 className="h2-title">Get Best Programs</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row academics-programs-box-row justify-content-center">
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div className="academics-box wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                <div className="academics-image-box">
                                    <img src="assets/bb/28.webp" width={306} height={331} alt="Academics Programs Image" />
                                </div><br />
                                <div className="academics-content-info">

                                    <div className="academics-apply-btn">
                                        <Link to="/gallery" className="read-more-btn" title="Apply Now"><span>Read More</span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div className="academics-box wow fadedown-animation" data-wow-duration="0.8s" data-wow-delay="0.3s">
                                <div className="academics-image-box">
                                    <img src="assets/bb/22.webp" width={306} height={331} alt="Academics Programs Image" />
                                </div>
                                <br />

                                <div className="academics-content-info">

                                    <div className="academics-apply-btn">
                                        <Link to="/gallery" className="read-more-btn" title="Apply Now"><span>Read More</span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div className="academics-box wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.4s">
                                <div className="academics-image-box">
                                    <img src="assets/bb/29.webp" width={306} height={331} alt="Academics Programs Image" />
                                </div>
                                <br />

                                <div className="academics-content-info">

                                    <div className="academics-apply-btn">
                                        <Link to="/gallery" className="read-more-btn" title="Apply Now"><span>Read More</span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div className="academics-box wow fadedown-animation" data-wow-duration="0.8s" data-wow-delay="0.5s">
                                <div className="academics-image-box">
                                    <img src="assets/bb/30.webp" width={306} height={331} alt="Academics Programs Image" />
                                </div>
                                <br />

                                <div className="academics-content-info">

                                    <div className="academics-apply-btn">
                                        <Link to="/gallery" className="read-more-btn" title="Apply Now"><span>Read More</span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default HomeGallery