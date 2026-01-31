import React from 'react'
import { Link } from "react-router-dom";
import LatestBlogs from '../home/LatestBlogs';



const Blog = () => {
    return (
        <>
            <div>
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
                                    <h1 className="h1-title">Latest Blog</h1>
                                    <div className="banner-breadcrum">
                                        <ul>
                                            <li><Link to="/" title="Home">Home</Link></li>
                                            <li><i className="fa-solid fa-angle-right" /></li>
                                            <li>Blog</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>



                <section className="our-blog-sec sec-space" style={{marginTop:"-192px"}}> 
                <div className="container">
                    {/* <div className="row">
                        <div className="col-lg-12">
                            <div className="sec-title text-center">
                                <span className="sub-title">Our Blog</span>
                                <h2 className="h2-title">Latest Blog &amp; News</h2>
                            </div>
                        </div>
                    </div> */}
                    <br />
                    <br />
                    <br />
                    <br />
                    <div className="row our-blog-row justify-content-center">
                        <div className="col-lg-4 col-md-6">
                            <div className="common-post-card blog-card wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                <div className="post-image-box-wp">
                                    <div className="post-image">
                                        <img src="assets/bb/11.webp" width={356} height={266} alt="Blog Image" />
                                    </div>
                                </div>
                                <div className="common-post-content">
                                    <div className="post-lessons-info">
                                        <ul>
                                            <li>
                                                <span className="post-info-icon">
                                                    <img src="assets/images/date-icon.svg" width={20} height={17} alt="Book Icon" />
                                                </span>
                                                <span className="post-info-text">7 October, 2024</span>
                                            </li>
                                            
                                        </ul>
                                    </div>
                                    <div className="post-content-title">
                                        <a href="blog-detail.html" title="How can students effectively improve their communication skills?">
                                            <h4 className="h4-title" style={{fontSize:""}}>Discipline Is The Key To Success</h4>
                                        </a>
                                    </div>
                                    <div className="post-content-description-text">
                                        <p>Theodore Roosevelt once said, “With self-discipline, almost anything is possible.” Self-discipline is, indeed, regarded as one of the keys to success.</p>
                                    </div>
                                    <div className="post-content-btn">
                                        <a href="blog-detail.html" className="read-more-btn" title="Read More"><span>Read
                                            More</span></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="common-post-card blog-card wow fadedown-animation" data-wow-duration="0.8s" data-wow-delay="0.3s">
                                <div className="post-image-box-wp">
                                    <div className="post-image">
                                        <img src="assets/bb/30.webp" width={356} height={266} alt="Blog Image" />
                                    </div>
                                </div>
                                <div className="common-post-content">
                                    <div className="post-lessons-info">
                                        <ul>
                                            <li>
                                                <span className="post-info-icon">
                                                    <img src="assets/images/date-icon.svg" width={20} height={17} alt="Book Icon" />
                                                </span>
                                                <span className="post-info-text">7 November, 2024</span>
                                            </li>
                                            
                                        </ul>
                                    </div>
                                    <div className="post-content-title">
                                        <a href="blog-detail.html" title="It is a long established fact that a reader will be">
                                            <h4 className="h4-title">Dance Music & Theater  </h4>
                                        </a>
                                    </div>
                                    <div className="post-content-description-text">
                                        <p>Dance, music, and theatre activities are an integral part of the Bhartiya Gyan Middle School curriculum and is included as co-curricular, subject-enrichment & art-integrated activities. Explore vibrant dance forms, melodious music, and dramatic storytelling.</p>
                                    </div>
                                    <div className="post-content-btn">
                                        <a href="blog-detail.html" className="read-more-btn" title="Read More"><span>Read
                                            More</span></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                            <div className="common-post-card blog-card wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.4s">
                                <div className="post-image-box-wp">
                                    <div className="post-image">
                                        <img src="assets/bb/17.webp" width={356} height={266} alt="Blog Image" />
                                    </div>
                                </div>
                                <div className="common-post-content">
                                    <div className="post-lessons-info">
                                        <ul>
                                            <li>
                                                <span className="post-info-icon">
                                                    <img src="assets/images/date-icon.svg" width={20} height={17} alt="Book Icon" />
                                                </span>
                                                <span className="post-info-text">7 February, 2024</span>
                                            </li>
                                            
                                        </ul>
                                    </div>
                                    <div className="post-content-title">
                                        <a href="blog-detail.html" title="Azure AI Fundamentals: How to Pass the AI-900">
                                            <h4 className="h4-title">Academic Enhancement Activities </h4>
                                        </a>
                                    </div>
                                    <div className="post-content-description-text">
                                        <p>Go beyond the textbook! Debate, Quizes Speech, and Oratory Competitions – we ignite student's passion for learning through interactive experiences. Sharpening student's critical thinking, expanding their knowledge, and excelling in every subject..</p>
                                    </div>
                                    <div className="post-content-btn">
                                        <a href="blog-detail.html" className="read-more-btn" title="Read More"><span>Read
                                            More</span></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            </div>
        </>
    )
}

export default Blog