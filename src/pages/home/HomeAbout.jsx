import React from 'react'
import { Link } from "react-router-dom";


const HomeAbout = () => {
    return (
        <>
            <div style={{marginTop:"20px", color:"black", fontSize:"20px"}}>
                <marquee width="" direction="left" height="">
                 <b> Teacher Vacancy Available. </b>
                </marquee>
            </div>


            <section className="about-sec" style={{marginTop:"-80px"}}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="about-image-content wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                <div className="about-image-box-wp">
                                    <div className="about-image-box-bg">
                                        <div className="about-image-bg-shape" />
                                    </div>
                                    <div className="about-image">
                                        <img src="assets/images/about-us-image.webp" width={444} height={557} alt="About Us Image" />
                                    </div>
                                    <div className="about-image-icon-wp">
                                        <div className="about-image-icon top-icon">
                                            <img src="assets/images/ribbon-tag-1-icon.png" width={56} height={56} alt="About Image Icon" />
                                        </div>
                                        <div className="about-image-icon bottom-icon">
                                            <img src="assets/images/academic-cap-1.png" width={56} height={56} alt="About Image Icon" />
                                        </div>
                                    </div>
                                </div>
                                <div className="students-endroll-box move-element-animation-2">
                                    <div className="students-endroll-title">
                                        <h5 className="h5-title">Students Endroll</h5>
                                    </div>
                                    <div className="students-endroll-image">
                                        <img src="assets/images/graph-image.svg" width={217} height={80} alt="Graph Image" />
                                    </div>
                                    <div className="students-endroll-text">
                                        <p>100% Than Last Month</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 align-self-center">
                            <div className="about-content wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                <div className="sec-title">
                                    {/* <span className="sub-title">About Us</span> */}
                                    <h2 className="h2-title">About Us</h2>
                                </div>
                                <div className="about-text">
                                    <p>One of India's top providers of health and safety education is Bhartiya Gyan Middle School. is authorized by the Indian government.</p>
                                    <p> Bhartiya Gyan Middle School was established in 2006, and over the duration of its more than 18+ years of existence, it has made impressive achievements and sustained an integrated development of all services for the needs of the students. We effectively shaped the careers of thousands of students in the health and safety industry. And we sustained our legacy of quality assurance.</p>
                                </div>
                                <div className="about-feature-info">
                                    <div className="about-feature-box">
                                        <div className="about-feature-icon">
                                            <img src="assets/images/learn-icon.svg" width={25} height={25} alt="Learn The Best Image" />
                                        </div>
                                        <div className="about-feature-text">
                                            <h4 className="h4-title" style={{ fontSize: "22px" }}>Fully CCTV Campus</h4>
                                            <p>With the help of school security camera footage, we deploy CCTV security in the classroom to monitor student activities and allow administrators to monitor student behavior.</p>
                                        </div>
                                    </div>
                                </div>
                                <br />
                                <div className="about-feature-box">
                                    <div className="about-feature-icon">
                                        <img src="assets/images/users-icon.svg" width={29} height={20} alt="Expert Instructors Image" />
                                    </div>
                                    <div className="about-feature-text">
                                        <h4 className="h4-title" style={{ fontSize: "22px" }}>20-25 Student in each Classroom
                                        </h4>
                                        <p>Each student may receive the attention they require from their teacher when there are fewer pupils.</p>
                                    </div>
                                </div>
                                <div className="about-content-btn">
                                    <Link to="/about-us" className="sec-btn" title="Read More"><span>Read More</span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-10 mx-auto">
                            <div className="about-counter-row wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.2s" id="about_counter">
                                <div className="about-counter-box-wp">
                                    <div className="about-counter-box">
                                        <h3 className="h3-title"><span className="counting" data-count={12}>12</span>+</h3>
                                        <div className="about-counter-text">
                                            <p>Teachers</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="about-counter-box-wp">
                                    <div className="about-counter-box">
                                        <h3 className="h3-title"><span className="counting" data-count={10}>10</span>+</h3>
                                        <div className="about-counter-text">
                                            <p>Classroom</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="about-counter-box-wp">
                                    <div className="about-counter-box">
                                        <h3 className="h3-title"><span className="counting" data-count={330}>330</span>+</h3>
                                        <div className="about-counter-text">
                                            <p>Students</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="about-counter-box-wp">
                                    <div className="about-counter-box">
                                        <h3 className="h3-title"><span className="counting" data-count={3}>3</span>+</h3>
                                        <div className="about-counter-text">
                                            <p>Award</p>
                                        </div>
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

export default HomeAbout