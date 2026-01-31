import React from 'react'
import { Link } from "react-router-dom";


const LatestBlogs = () => {
    return (
        <>
            <section className="our-blog-sec sec-space" style={{marginTop:"-133px"}}> 
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="sec-title text-center">
                                <span className="sub-title">Our Blog</span>
                                <h2 className="h2-title">Latest Blog &amp; News</h2>
                            </div>
                        </div>
                    </div>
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



        </>
    )
}

export default LatestBlogs