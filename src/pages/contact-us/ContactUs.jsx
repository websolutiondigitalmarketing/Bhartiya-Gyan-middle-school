import React, { useState } from 'react'
import { Link } from "react-router-dom";
import WhatsappIcon from '../../pages/WhatsappIcon';
import Footer from '../../component/layout/Footer';
import emailjs from "@emailjs/browser";




const ContactUs = () => {

    const [name, setName] = useState("");
    const [mail, setmail] = useState("");
    const [massages, setMassages] = useState("");
    const [number, setNumber] = useState("");
    const [state, setState] = useState("");
    const [subject, setSubject] = useState("");
    const [city, setCity] = useState("");

    const nameChange = (e) => {
        const value = e.target.value;
        setName(value);
    };
    const stateChange = (e) => {
        const value = e.target.value;
        setState(value);
    };
    const cityChange = (e) => {
        const value = e.target.value;
        setCity(value);
    };
    const subjectChange = (e) => {
        const value = e.target.value;
        setSubject(value);
    };
    const numberChange = (e) => {
        const value = e.target.value;
        setNumber(value);
    };

    const mailChange = (e) => {
        const value = e.target.value;
        setmail(value);
    };
    const massagesChange = (e) => {
        const value = e.target.value;
        setMassages(value);
    };


    const sendEmail = (e) => {
        e.preventDefault();
        emailjs
            .sendForm(

                "service_18mj1l6",
                "template_eoz2x28",
                "#myForm",
                "-KFp9oUojZS9NPNg_"
            )
            .then(
                function (response) {
                    console.log("SUCCESS!", response.status, response.text);
                    if (response.text === "OK") {
                        setName("");
                        setmail("");
                        setMassages("");
                        setNumber("");
                        setState("");
                        setSubject("");
                        setCity("");
                    }
                },
                function (error) {
                    console.log("FAILED...", error);
                }
            );
    };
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
                                    <h1 className="h1-title">Contact Us</h1>
                                    <div className="banner-breadcrum">
                                        <ul>
                                            <li><Link to="/" title="Home">Home</Link></li>
                                            <li><i className="fa-solid fa-angle-right" /></li>
                                            <li>Contact Us</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Banner End */}
                {/* Contact Us Start */}
                <section className="contact-us-sec sec-space">
                    <div className="container">
                        <div className="contact-us-links-row sec-space-bottom">
                            <div className="row justify-content-center">
                                <div className="col-lg-4 col-md-6">
                                    <div className="contact-us-link-box wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                        <div className="contact-us-link-icon">
                                            <img src="assets/images/contact-us-location-icon.svg" width={50} height={50} alt="Location Icon" />
                                        </div>
                                        <div className="contact-us-text">
                                            <h4 className="h4-title">Location</h4>
                                            <div className="contact-us-link-text">
                                                <Link to="https://g.co/kgs/xT5MeCW" style={{ color: "black" }} title="" target="_blank">
                                                Word No, 17, near Kendriya Vidhayalaya No 1, Nai Basti, Shiv Nagar, Hanuman Nagar, Adarsh Nagar Nai Basti, Satna, Madhya Pradesh 485005</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6">
                                    <div className="contact-us-link-box wow fadedown-animation" data-wow-duration="0.8s" data-wow-delay="0.3s">
                                        <div className="contact-us-link-icon">
                                            <img src="assets/images/contact-us-phone-icon.svg" width={50} height={50} alt="Phone Icon" />
                                        </div>
                                        <div className="contact-us-text">
                                            <h4 className="h4-title">Call Now</h4>
                                            <div className="contact-us-link-text">
                                                <a href="tel:9873654987" title="+91 8269346809" style={{ color: "black" }}>+91 8269346809</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 col-md-6">
                                    <div className="contact-us-link-box wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.4s">
                                        <div className="contact-us-link-icon">
                                            <img src="assets/images/contact-us-mail-icon.svg" width={50} height={50} alt="Mail Icon" />
                                        </div>
                                        <div className="contact-us-text">
                                            <h4 className="h4-title">Email Now</h4>
                                            <div className="contact-us-link-text">
                                                <a href="mailto:bhartiyagyanmiddleschool@gmail.com" title="info@courseshub.com"><span className="__cf_email__" data-cfemail="" style={{ color: "black" }}>bhartiyagyanmiddleschool@gmail.com</span></a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center">
                            <div className="col-lg-6">
                                <div className="contact-us-map-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                    <div style={{ overflow: 'hidden', maxWidth: '100%', width: 500, height: 500 }}><div id="g-mapdisplay" style={{ height: '100%', width: '100%', maxWidth: '100%' }}><iframe style={{ height: '100%', width: '100%', border: 0 }} frameBorder={0} src="https://www.google.com/maps/embed/v1/place?q=Bhartiya+Gyan+middle+school&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8" /></div><a className="embedded-map-code" rel="nofollow" href="https://www.bootstrapskins.com/themes" id="get-map-data">premium bootstrap themes</a><style dangerouslySetInnerHTML={{ __html: "#g-mapdisplay img{max-width:none!important;background:none!important;font-size: inherit;font-weight:inherit;}" }} /></div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="contact-us-box wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                                    <div className="sec-title">
                                        <span className="sub-title">Contact Us</span>
                                        <h2 className="h2-title">Need More Help ?</h2>
                                    </div>
                                    <div className="form-box">
                                        <form onSubmit={sendEmail} id="myForm" method="POST">
                                            <div className="row">
                                                <div className="col-lg-12">
                                                    <div className="form-input-wp">
                                                        <input type="text" className="form-input" placeholder="First Name"
                                                            name="from_name"
                                                            onChange={(e) => nameChange(e)}
                                                            required
                                                            value={name}
                                                            id="name"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="form-input-wp">
                                                        <input type="email" className="form-input" placeholder="Email Address"
                                                            id="email"
                                                            name='email'
                                                            onChange={(e) => mailChange(e)}
                                                            value={mail}
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="form-input-wp">
                                                        <input type="text" className="form-input" name="phone" placeholder="Phone No."
                                                            id="phone"
                                                            onChange={(e) => numberChange(e)}
                                                            value={number}
                                                            required

                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-lg-12">
                                                    <div className="form-input-wp">
                                                        <textarea className="form-input" placeholder="Message..."
                                                            id="address"
                                                            onChange={(e) => massagesChange(e)}
                                                            name='massage'
                                                            value={massages}
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-lg-12">
                                                    <div className="form-input-wp mb-0">
                                                        <button name="submit" type="submit" value="Submit" className="sec-btn">
                                                            <span>Submit Now</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <br />
            <br />
            <br />





        </>
    )
}

export default ContactUs