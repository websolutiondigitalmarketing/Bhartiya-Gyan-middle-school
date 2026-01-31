import React from 'react'
import { Link } from "react-router-dom";
import WhatsappIcon from '../../pages/WhatsappIcon';


const Footer = () => {
  return (
    <>


      <section className="apply-now-sec">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="apply-now-box wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="apply-now-shape animate-this">
                  <img src="assets/images/newsletter-bg-shape.svg" width={838} height={488} alt="Apply Now Background Shape" />
                </div>
                <div className="apply-now-content">
                  <div className="apply-now-image-box">
                    <img src="assets/images/apply-now-image.webp" width={305} height={287} alt="Apply Now Image" />
                  </div>
                  <div className="apply-now-text">
                    <div className="sec-title">
                      <span className="sub-title" style={{textTransform:"capitalize"}}>Apply Now</span>
                      <h3 className="h3-title">Get Your Best Skills Certificate Now !</h3>
                    </div>
                    <div className="apply-now-btn">
                      <Link to="/contact-us" className="sec-btn" title="Get Started"><span>Get
                        Started</span></Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="top-footer">
          <div className="footer-bg-aliment-wp">
            <div className="bg-aliment-1 rotate-animation">
              <img src="assets/images/aliment-01.svg" width={30} height={30} alt="Aliment" />
            </div>
            <div className="bg-aliment-2 rotate-animation">
              <img src="assets/images/aliment-05.svg" width={30} height={30} alt="Aliment" />
            </div>
            <div className="bg-aliment-3 rotate-animation">
              <img src="assets/images/aliment-01.svg" width={30} height={30} alt="Aliment" />
            </div>
            <div className="bg-aliment-4 animate-this">
              <img src="assets/images/aliment-07.svg" width={38} height={32} alt="Aliment" />
            </div>
            <div className="bg-aliment-5 animate-this">
              <img src="assets/images/aliment-06.svg" width={19} height={16} alt="Aliment" />
            </div>
            <div className="bg-aliment-6 zoom-fade-animation">
              <img src="assets/images/aliment-03.svg" width={29} height={29} alt="Aliment" />
            </div>
            <div className="bg-aliment-7 zoom-fade-animation">
              <img src="assets/images/aliment-03.svg" width={29} height={29} alt="Aliment" />
            </div>
            <div className="bg-aliment-8 animate-this">
              <img src="assets/images/aliment-08.svg" width={34} height={34} alt="Aliment" />
            </div>
            <div className="bg-aliment-9 zoom-fade-animation">
              <img src="assets/images/aliment-03.svg" width={58} height={58} alt="Aliment" />
            </div>
            <div className="bg-aliment-10 rotate-animation">
              <img src="assets/images/aliment-11.svg" width={30} height={30} alt="Aliment" />
            </div>
            <div className="bg-aliment-11 animate-this">
              <img src="assets/images/aliment-10.svg" width={26} height={22} alt="Aliment" />
            </div>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-lg-3 col-md-6">
                <div className="footer-about">
                  <div className="footer-logo">
                    <a to="index.html" title="Courseshub">
                      <img src="assets/bb/Bhartiya.png" style={{ width: "100px", height: "100px", marginTop: "" }} alt="Courseshub" />
                    </a>
                  </div>
                  <div className="footer-logo-about-text">
                    <p style={{ color: "white", textAlign: "" }}>Bhartiya Gyan Middle School is one of the best health and safety course providers in India. is approved by the government of India.</p>
                  </div>
                  <div className="social-info">
                    <h4 className="underline-title">Follow Us</h4>
                    <div className="footer-social-icons">
                      <a href="https://www.facebook.com/share/1FLb6F95N3/" title="Follow On Facebook" target="_blank"><img src="assets/images/facebook-icon.svg" width={8} height={15} alt="Facebook Icon" /></a>
                      <a href="https://www.instagram.com/bhartiyagyanmiddleschool/" title="Follow On Instagram" target="_blank"><img src="assets/images/instagram-icon.svg" width={14} height={14} alt="Instagram Icon" /></a>
                      <a href="https://www.youtube.com/@BhartiyaGyanMiddleSchool" title="Follow On Linkedin" target="_blank"><img src="assets/bb/download.png" width={1} height={1} style={{ width: "25px", height: "25px" }} alt="Linkedin Icon" /></a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="our-link-box">
                  <div className="our-link-content">
                    <h4 className="underline-title">Our Link</h4>
                    <ul style={{ color: "white" }}>
                      <li><Link to="/" title="Home">Home</Link></li>
                      <li><Link to="/about-us" title="About Us">About Us</Link></li>
                      <li><Link to="/facility" title="FAQ">Facility</Link></li>
                      <li><Link to="/director-message" title="Courses">Director Message</Link></li>


                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="our-link-box">
                  <div className="our-link-content">
                    <h4 className="underline-title">Top Category</h4>
                    <ul style={{ color: "white" }}>
                      <li><Link to="/activities" title="Blog">Activities</Link></li>
                      <li><Link to="/gallery" title="Contact Us">Gallery</Link></li>
                      <li><Link to="/blog" title="Contact Us">Blog</Link></li>
                      {/* <li><Link to="contact-us.html" title="Contact Us">Top Result</Link></li> */}
                      <li><Link to="/contact-us" title="Contact Us">Contact Us</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="contact-info-box">
                  <h4 className="underline-title">Contact Us</h4>
                  <ul style={{ color: "white" }}>
                    <li>
                      <span className="contact-icon">
                        <img src="assets/images/location-icon-2.svg" width={16} height={18} alt="Location Icon" />
                      </span>
                      <span className="contact-text">
                        <Link to="https://g.co/kgs/xT5MeCW"  target="_blank">Word No, 17, near Kendriya Vidhayalaya No 1, Nai Basti, Shiv Nagar, Hanuman Nagar, Adarsh Nagar Nai Basti, Satna, Madhya Pradesh 485005</Link>
                      </span>
                    </li>
                    <li>
                      <span className="contact-icon">
                        <img src="assets/images/phone-icon.svg" width={19} height={19} alt="Phone Icon" />
                      </span>
                      <span className="contact-text">
                        <a style={{ color: "white" }} href="tel:+918269346809" title="+918269346809">+91 8269346809</a>
                      </span>
                    </li>
                    <li>
                      <span className="contact-icon">
                        <img src="assets/images/mail-icon.svg" width={19} height={13} alt="Mail Icon" />
                      </span>
                      <span className="contact-text">
                        <a style={{ color: "white" }} href="mailto:bhartiyagyanmiddleschool@gmail.com" title="info@courseshub.com"><span className="__cf_email__" data-cfemail="1d74737b725d7e72686f6e786e75687f337e7270">bhartiyagyanmiddleschool@gmail.com</span></a>

                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom-footer">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="footer-bottom-box">
                  <div className="copy-right">
                    <p> <span id="" /> <a style={{ color: "white" }} href="tel:+918982471422" target="_blank"> 2025 © Bhartiya Gyan Middle School | Designed by Web solution & digital marketing</a></p>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <WhatsappIcon />



    </>
  )
}

export default Footer