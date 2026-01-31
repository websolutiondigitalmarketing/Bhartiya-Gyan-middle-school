import React from 'react'
import { Link } from "react-router-dom";


const Admission = () => {
    return (
        <>
            <section className="inner-banner">
                <div className="main-banner-bg-shape">
                    <div className="shape-1" />
                    <div className="shape-2" />
                </div>
                <div className="inner-banner-bg-aliment-wp">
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
                    <div className="bg-aliment-9 zoom-fade-animation">
                        <img src="assets/images/aliment-03.svg" width={29} height={29} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-10 rotate-animation">
                        <img src="assets/images/aliment-09.svg" width={30} height={30} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-11 animate-this">
                        <img src="assets/images/aliment-08.svg" width={34} height={34} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-12 animate-this">
                        <img src="assets/images/aliment-10.svg" width={26} height={22} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-13 rotate-animation">
                        <img src="assets/images/aliment-11.svg" width={30} height={30} alt="Aliment" />
                    </div>
                    <div className="bg-aliment-14 animate-this">
                        <img src="assets/images/aliment-07.svg" width={38} height={32} alt="Aliment" />
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="banner-content text-center">
                                <h1 className="h1-title">Admission</h1>
                                <div className="banner-breadcrum">
                                    <ul>
                                        <li><Link to="/" title="Home">Home</Link></li>
                                        <li><i className="fa-solid fa-angle-right" /></li>
                                        <li>Admission</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="instructor-detail-sec sec-space" style={{ marginTop: "-92px" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                <div className="">
                                    <img src="assets/bb/1743403776248.webp" style={{borderRadius:"15px"}} width={416} height={517} alt="Dana White Image" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}

export default Admission