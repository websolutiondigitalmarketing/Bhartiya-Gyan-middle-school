import React from 'react'
import SliderProduct from '../../component/slidercomponent/SliderProduct'
import { Link } from "react-router-dom";
import HomeAbout from '../home/HomeAbout';
import HomeMission from '../home/HomeMission';
import OurTeam from '../home/OurTeam';
import Testimonial from '../home/Testimonial';
import LatestBlogs from '../home/LatestBlogs';


const AboutUs = () => {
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
                <h1 className="h1-title">About Us</h1>
                <div className="banner-breadcrum">
                  <ul>
                    <li><Link to="/" title="Home">Home</Link></li>
                    <li><i className="fa-solid fa-angle-right" /></li>
                    <li>About Us</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <HomeAbout />

      <section className="our-features">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="our-features-content wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="sec-title">
                  <span className="sub-title">Our School</span>
                  {/* <h2 className="h2-title">Why We Are Path to Excellence &amp; Success</h2> */}
                </div>
                <div className="our-features-info">
                  <div className="our-features-info-box">
                    <div className="our-features-icon">
                      <img src="assets/images/our-features-icon-1.svg" width={40} height={39} alt="Our Features Icon" />
                    </div>
                    <div className="our-features-info-text">
                      <h4 className="h4-title">Best School</h4>
                      <p style={{ textAlign: "justify" }}>Bhartiya Gyan Middle School  is one of the best health and safety course providers in India. is approved by the government of India.</p>
                    </div>
                  </div>
                  <div className="our-features-info-box">
                    <div className="our-features-icon">
                      <img src="assets/images/our-features-icon-2.svg" width={40} height={39} alt="Our Features Icon" />
                    </div>
                    <div className="our-features-info-text">
                      <h4 className="h4-title">Convenient Practice</h4>
                      <p style={{ textAlign: "justify" }}>In the more than eighteen years from its founding in 2006, Bhartiya Gyan Middle School has achieved remarkable success and maintained an integrated development of all services for the benefit of the students. Thousands of students' careers in the health and safety sector were successfully shaped by us. Additionally, we continued our tradition of quality control.
                      </p>
                      <p style={{ textAlign: "justify" }}>Teachers at Bhartiya Gyan Middle School are dedicated to helping students grow and develop continuously so they can realize their full potential and succeed in anything they do in the future.
                      </p>
                      <p style={{ textAlign: "justify" }}>We think that current students will benefit from a robust network of alumni and their knowledge. In order to ease the sharing of knowledge and skills across many businesses and professions, we also hope to strengthen the alumni network and encourage connections among them.
                      </p>
                    </div>
                  </div>
                  {/* <div className="our-features-info-box">
                    <div className="our-features-icon">
                      <img src="assets/images/our-features-icon-3.svg" width={40} height={36} alt="Our Features Icon" />
                    </div>
                    <div className="our-features-info-text">
                      <h4 className="h4-title">Video Lecture</h4>
                      <p>Nam nulla mauris, posuere in libero sed, rhoncus venenatis libero. Sed at elit
                        sodales ligula sodales interdum non vel ipsum.</p>
                    </div>
                  </div>
                  <div className="our-features-info-box">
                    <div className="our-features-icon">
                      <img src="assets/images/our-features-icon-4.svg" width={40} height={31} alt="Our Features Icon" />
                    </div>
                    <div className="our-features-info-text">
                      <h4 className="h4-title">Live Classes</h4>
                      <p>Nam nulla mauris, posuere in libero sed, rhoncus venenatis libero. Sed at elit
                        sodales ligula sodales interdum non vel ipsum.</p>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
            <div className="col-lg-6 align-self-center">
              <div className="our-features-image-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="our-features-image">
                  <img src="assets/images/our-features-image.webp" width={510} height={693} alt="About Us Image" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="our-skills-sec sec-space">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="our-skills-content wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="sec-title">
                  <span className="sub-title">Our Skills</span>
                  <h2 className="h2-title">Learn &amp; Grow Your Skill From Anywhere</h2>
                </div>
                <div className="our-skills-text">
                  <p>Donec suscipit ante ante, eget pretium ante luctus nec. Cras ex enim, egestas vel
                    condimentum sit amet, pulvinar id tortor. Curabitur eget nisi sed nulla ornare elementum
                    ac vitae enim.</p>
                </div>
                <div className="our-skills-feature-info">
                  <div className="our-skills-feature-box">
                    <div className="our-skills-feature-icon-title">
                      <div className="our-skills-feature-icon">
                        <img src="assets/images/circle-check-icon.svg" alt="Circle Check Icon" />
                      </div>
                      <h4 className="h4-title">Best Trainers</h4>
                    </div>
                    <div className="our-skills-feature-text">
                      <p>Quisque tellus tellus, accumsan a elementum ut, hendrerit id sem.</p>
                    </div>
                  </div>
                  <div className="our-skills-feature-box">
                    <div className="our-skills-feature-icon-title">
                      <div className="our-skills-feature-icon">
                        <img src="assets/images/circle-check-icon.svg" alt="Circle Check Icon" />
                      </div>
                      <h4 className="h4-title">Flexible</h4>
                    </div>
                    <div className="our-skills-feature-text">
                      <p>Quisque tellus tellus, accumsan a elementum ut, hendrerit id sem.</p>
                    </div>
                  </div>
                  <div className="our-skills-feature-box">
                    <div className="our-skills-feature-icon-title">
                      <div className="our-skills-feature-icon">
                        <img src="assets/images/circle-check-icon.svg" alt="Circle Check Icon" />
                      </div>
                      <h4 className="h4-title">Easy Learning</h4>
                    </div>
                    <div className="our-skills-feature-text">
                      <p>Quisque tellus tellus, accumsan a elementum ut, hendrerit id sem.</p>
                    </div>
                  </div>
                  <div className="our-skills-feature-box">
                    <div className="our-skills-feature-icon-title">
                      <div className="our-skills-feature-icon">
                        <img src="assets/images/circle-check-icon.svg" alt="Circle Check Icon" />
                      </div>
                      <h4 className="h4-title">Affordable Price</h4>
                    </div>
                    <div className="our-skills-feature-text">
                      <p>Quisque tellus tellus, accumsan a elementum ut, hendrerit id sem.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 align-self-center">
              <div className="skill-counter-box-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="skill-counter-box" id="progress_bar">
                  <div className="skill-progress-one">
                    <div className="skill-bar-box-one">
                      <h4 className="h4-title">Case Study Success</h4>
                      <div className="skill-bar-percent-one">
                        <h4 className="h4-title counting" data-count={95}>0</h4>
                        <span className="h4-title">%</span>
                      </div>
                      <div className="skill-bar skill-bar-one" data-width="95%">
                        <div className="skill-bar-inner skill-bar-inner-one" />
                      </div>
                    </div>
                  </div>
                  <div className="skill-progress-one">
                    <div className="skill-bar-box-one">
                      <h4 className="h4-title">Engaging</h4>
                      <div className="skill-bar-percent-one">
                        <h4 className="h4-title counting" data-count={70}>0</h4>
                        <span className="h4-title">%</span>
                      </div>
                      <div className="skill-bar skill-bar-one" data-width="70%">
                        <div className="skill-bar-inner skill-bar-inner-one" />
                      </div>
                    </div>
                  </div>
                  <div className="skill-progress-one">
                    <div className="skill-bar-box-one">
                      <h4 className="h4-title">Student Community</h4>
                      <div className="skill-bar-percent-one">
                        <h4 className="h4-title counting" data-count={80}>0</h4>
                        <span className="h4-title">%</span>
                      </div>
                      <div className="skill-bar skill-bar-one" data-width="80%">
                        <div className="skill-bar-inner skill-bar-inner-one" />
                      </div>
                    </div>
                  </div>
                  <div className="skill-progress-one">
                    <div className="skill-bar-box-one">
                      <h4 className="h4-title">Expert Learning</h4>
                      <div className="skill-bar-percent-one">
                        <h4 className="h4-title counting" data-count={90}>0</h4>
                        <span className="h4-title">%</span>
                      </div>
                      <div className="skill-bar skill-bar-one" data-width="90%">
                        <div className="skill-bar-inner skill-bar-inner-one" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      <HomeMission />
      <OurTeam />
      <Testimonial />
      <LatestBlogs />
      <br />
      <br />
      <br />






    </>
  )
}

export default AboutUs