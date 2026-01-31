import React from 'react'
import { Link } from "react-router-dom";


const Facility = () => {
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
                <h1 className="h1-title">Facility</h1>
                <div className="banner-breadcrum">
                  <ul>
                    <li><Link to="/" title="Home">Home</Link></li>
                    <li><i className="fa-solid fa-angle-right" /></li>
                    <li>Facility</li>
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
                  <img src="assets/bb/Computer Lab.webp" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="instructor-detail-info-box">
                  <div className="instructor-detail-info-name">
                    <h3 className="h3-title">Computer Lab</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                      Additionally, it features a state-of-the-art computer lab for students in Classes 5th through 10th. Senior students get access to the internet as well. We now have a separate computer lab for senior secondary students after the computer lab was expanded.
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
                    <h3 className="h3-title">Transport</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    Only day scholars have access to bus services. It is not possible to withdraw this facility in between sessions. It is asked that parents drop their kids off at the bus stop at least ten minutes early in the morning and pick them up at the same stop in the afternoon. The transportation department sets the bus stop for each route. It is anticipated that students who use the bus service would stay for the entire class. The whole cost of the session must be paid if someone needs the bus service in between sessions. Between sessions, there is no withdrawal from the bus facility. If so, the full session transportation fare will be billed.
                    </p>

                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/Transport.webp" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-lg-5">
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/physics-lab1.webp" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="instructor-detail-info-box">
                  <div className="instructor-detail-info-name">
                    <h3 className="h3-title">Science Lab</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    For students in Classes 5-10th, it also has a cutting-edge science lab. The lab is also open to senior students. The senior secondary pupils now have their own science lab thanks to the expansion of the science lab.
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
                    <h3 className="h3-title">Medical Facilities</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    As the Medical Officer, a qualified and experienced doctor makes frequent visits to the hostel. Students undergo medical examinations, and a record is kept. If the doctor determines that a kid requires special medical care, the parents or local guardians are notified. Students who experience minor injuries during training, sports, or games are promptly attended to, and the office has a well-stocked first aid kit available 24/7. The school has one car on standby in case of an emergency.
                    </p>

                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/Healthcare-technology.webp" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>

          </div>
          <div className="row mt-lg-5">
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-image-box wow left-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="">
                  <img src="assets/bb/The.webp" style={{ borderRadius: "10px" }} width={416} height={517} alt="Dana White Image" />
                </div>
              </div>
            </div>
            <div className="col-xl-6 col-lg-6">
              <div className="instructor-detail-info-wp wow right-animation" data-wow-duration="0.8s" data-wow-delay="0.2s">
                <div className="instructor-detail-info-box">
                  <div className="instructor-detail-info-name">
                    <h3 className="h3-title">Library</h3>
                  </div>
                  <br />
                  <div className="instructor-detail-info-description">
                    <p style={{ textAlign: "justify" }}>
                    Books, movies, recorded sound, magazines, realia, and digital media are all found at school libraries, just like in public libraries. These resources are intended to improve and broaden the school curriculum in addition to providing entertainment, education, and enjoyment for all members of the school community.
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

export default Facility