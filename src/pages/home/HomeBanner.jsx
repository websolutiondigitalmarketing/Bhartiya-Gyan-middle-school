import React from 'react'

const HomeBanner = () => {
    return (
        <>

            <section className="main-banner">
                <div className="main-banner-bg-shape">
                    <div className="shape-1" />
                    <div className="shape-2" />
                </div>
                <div className="main-banner-bg-aliment-wp">
                    <div className="bg-aliment-1 rotate-animation">
                        <img src="assets/images/aliment-01.svg" width={30} height={30} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-2 animate-this">
                        <img src="assets/images/aliment-02.svg" width={26} height={22} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-3 zoom-fade-animation">
                        <img src="assets/images/aliment-03.svg" width={44} height={44} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-4 rotate-animation">
                        <img src="assets/images/aliment-01.svg" width={30} height={30} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-5 animate-this">
                        <img src="assets/images/aliment-04.svg" width={26} height={22} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-6 zoom-fade-animation">
                        <img src="assets/images/aliment-03.svg" width={44} height={44} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-7 rotate-animation">
                        <img src="assets/images/aliment-05.svg" width={30} height={30} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-8 animate-this">
                        <img src="assets/images/aliment-06.svg" width={19} height={16} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-9 animate-this">
                        <img src="assets/images/aliment-07.svg" width={38} height={32} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-10 zoom-fade-animation">
                        <img src="assets/images/aliment-03.svg" width={29} height={29} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-11 zoom-fade-animation">
                        <img src="assets/images/aliment-03.svg" width={29} height={29} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-12 animate-this">
                        <img src="assets/images/aliment-08.svg" width={34} height={34} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-13 zoom-fade-animation">
                        <img src="assets/images/aliment-03.svg" width={44} height={44} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-14 rotate-animation">
                        <img src="assets/images/aliment-09.svg" width={30} height={30} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-15 zoom-fade-animation">
                        <img src="assets/images/aliment-03.svg" width={58} height={58} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-16 animate-this">
                        <img src="assets/images/aliment-10.svg" width={26} height={22} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-17 rotate-animation">
                        <img src="assets/images/aliment-11.svg" width={30} height={30} alt="Aliment" />
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="banner-content">
                                <span className="sub-title wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">More
                                    Then 26,000+ Courses From Us</span>
                                <h1 className="h1-title wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.3s">Learn
                                    Anything Anywhere Now !</h1>
                                <div className="banner-description-wp wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.4s">
                                    <div className="banner-description-text">
                                        <p>World class training and education by out top teachers for the best stadues</p>
                                    </div>
                                </div>
                                <div className="banner-btn wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.5s">
                                    <a to="contact-us.html" className="sec-btn" title="Get Started"><span>Get Started</span></a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="banner-image-content wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.4s">
                                <div className="banner-image-shape">
                                    <img src="assets/images/arrow-aliment.svg" className="move-element-animation-1" width={123} height={142} alt="Arrow Aliment" />
                                </div>
                                <div className="banner-image-box">
                                    <div className="banner-image">
                                        <img src="assets/images/banner-img.png" width={510} height={697} alt="Banner Image" />
                                    </div>
                                </div>
                                <div className="congra-box move-element-animation-2">
                                    <div className="congra-icon">
                                        <img src="assets/images/note-icon.svg" width={24} height={30} alt="Note Icon" />
                                    </div>
                                    <div className="congra-text">
                                        <h5 className="h5-title">Congratulations</h5>
                                        <p>Our Admission Open</p>
                                    </div>
                                </div>
                                <div className="certification-box-wp">
                                    <div className="certification-icon">
                                        <img src="assets/images/right-big-icon.svg" width={30} height={15} alt="Right Icon" />
                                    </div>
                                    {/* <div className="certification-box">
                                        <div className="certification-text">
                                            <p>certification guaranty100%</p>
                                        </div>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default HomeBanner