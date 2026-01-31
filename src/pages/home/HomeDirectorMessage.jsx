import React from 'react'
import { Link } from "react-router-dom";


const HomeDirectorMessage = () => {
    return (
        <>

            <section className="instructor-detail-sec sec-space" style={{ marginTop: "-92px" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-4 col-lg-5">
                            <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                <div className="instructor-detail-image">
                                    <img src="assets/bb/Dheerendra Kushwaha.webp" width={416} height={517} alt="Dana White Image" />
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-8 col-lg-7">
                            <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                <div className="instructor-detail-info-box">
                                    <div className="instructor-detail-info-name">
                                        <span className="sub-title">Director Message</span>
                                        <h3 className="h3-title">Dheerendra Kushwaha</h3>
                                        <p><b>“A learned man has always wealth in himself”</b></p>
                                    </div>
                                    <br />
                                    <div className="instructor-detail-info-description">
                                        <p style={{ textAlign: "justify" }}>
                                            We have taken a completely new turn. for blooming up the education system by striving for excellence in every possible field and achieving it in a spectacular way. A committed and supportive school, and through collaborative efforts we can achieve more to benefit our students who are the future leaders of tomorrow.
                                        </p>
                                        <p style={{ textAlign: "justify" }}>Bhartiya Gyan Middle School will tend to go to every extent to achieve holistic development for our children, where we guide students to develop capabilities, acquire knowledge, virtues and provide service. We are on a path of building an ideal structure for education, liberal ideas and advancement in science and technology which would prove best for our future generations.
                                        </p>
                                        <p><b>“Just passes the time but vision and action can change the world”</b></p>

                                    </div>
                                    <div className="instructor-contact-detail">
                                        <h4 className="h4-title">Contact Me</h4>
                                        <ul>
                                            <li>
                                                <a href="tel:+918269346809" title="+91 8269346809">
                                                    <span className="instructor-contact-icon">
                                                        <img src="assets/images/phone-icon.svg" width={19} height={19} alt="Phone Icon" />
                                                    </span>
                                                    <span className="instructor-contact-text"> +91 8269346809 </span>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="mailto:bhartiyagyanmiddleschool@gmail.com" title="bhartiyagyanmiddleschool@gmail.com">
                                                    <span className="instructor-contact-icon">
                                                        <img src="assets/images/mail-icon.svg" width={19} height={13} alt="Mail Icon" />
                                                    </span>
                                                    <span className="instructor-contact-text"> <span className="__cf_email__">bhartiyagyanmiddleschool@gmail.com</span> </span>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="instructor-detail-social-info">
                                        <div className="footer-social-icons">
                                            <a href=" https://www.facebook.com/share/1FLb6F95N3/" title="Follow On Facebook" target="_blank"><img src="assets/images/facebook-icon.svg" width={8} height={15} alt="Facebook Icon" /></a>
                                            <a href="https://www.instagram.com/bhartiyagyanmiddleschool/" title="Follow On Instagram" target="_blank"><img src="assets/images/instagram-icon.svg" width={14} height={14} alt="Instagram Icon" /></a>
                                            <a href="https://www.youtube.com/@BhartiyaGyanMiddleSchool" title="Follow On Youtube" target="_blank"><img src="assets/bb/download.png" style={{ width: "20px", height: "20px" }} alt="Linkedin Icon" /></a>
                                        </div>
                                    </div>
                                    <br />
                                    <br />
                                    <br />
                                    <br />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default HomeDirectorMessage