import React from 'react'
import { Link } from "react-router-dom";


const Activities = () => {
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
                                <h1 className="h1-title">Activities</h1>
                                <div className="banner-breadcrum">
                                    <ul>
                                        <li><Link to="/" title="Home">Home</Link></li>
                                        <li><i className="fa-solid fa-angle-right" /></li>
                                        <li>Activities</li>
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
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/Sports and Athletics.webp" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="instructor-detail-info-box">
                  <div className="instructor-detail-info-name">
                    <h3 className="h3-title">Sports and Athletics</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    We provide a thorough sports curriculum that fosters the growth of kids' physical prowess, sportsmanship, and collaboration. Students are able to participate in a variety of sports, including football, basketball, cricket, swimming, and athletics, thanks to our well-equipped sports facilities and knowledgeable coaches.
                    </p>

                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-lg-5">
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="instructor-detail-info-box">
                  <div className="instructor-detail-info-name">
                    <h3 className="h3-title">Arts and Culture</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    In order to foster creativity and self-expression, the arts are essential. Through drama, dance, music, painting, and sculpting, our school offers pupils a dynamic environment in which to explore their artistic abilities. To highlight their creative accomplishments, we regularly host exhibitions and concerts.
                    </p>

                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/Arts and Culture.jpeg" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-lg-5">
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/Clubs and Societies.JPEG" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="instructor-detail-info-box">
                  <div className="instructor-detail-info-name">
                    <h3 className="h3-title">Clubs and Societies</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    We have many clubs and societies that serve a variety of interests and passions. Students can join clubs like robotics, coding, photography, debating, environmental conservation, and community service, which give them a chance to explore their interests, learn new skills, and work on worthwhile projects.
                    </p>

                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-lg-5">
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="instructor-detail-info-box">
                  <div className="instructor-detail-info-name">
                    <h3 className="h3-title">Field Trips and Excursions</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    We think that a comprehensive education requires experiential learning. Field trips and excursions to a variety of educational and recreational locations are planned by our school. These excursions give students practical experience, broaden their knowledge, and encourage curiosity and adventure.
                    </p>

                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/Field Trips and Excursions.webp" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>

          </div>
          <div className="row mt-lg-5">
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/Competitions and Events.AVIF" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="instructor-detail-info-box">
                  <div className="instructor-detail-info-name">
                    <h3 className="h3-title">Competitions and Events</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    We encourage our pupils to take part in a variety of intra- and inter-school events and competitions. These consist include sporting events, science fairs, art contests, academic quizzes, and cultural festivals. These kinds of activities help our students develop a spirit of accomplishment, healthy competition, and teamwork.
                    </p>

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

export default Activities