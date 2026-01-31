import React, { useState } from 'react'
import { Link } from "react-router-dom";
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdClose } from 'react-icons/io';
import emailjs from "@emailjs/browser";




const Hadear = () => {
  const [toggle, setToggle] = useState(false);

  const CloseClick = () => {
    setToggle(false);

  };
  const [ismobile, setIsmobile] = useState(0);

  // const { categorytotal } = useSelector((store) => store.categoryAll);


  const [showAbout, setShowAbout] = useState(true);
  const [showInterior, setShowInterior] = useState(true);
  const [showGallery, setShowGallery] = useState(true);

  const closemenu = () => {
    document.getElementById("mytogglebtn").classList.add("collapsed");
    document.getElementById("menu").classList.remove("in");
  };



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

      // "service_oumku8k",
      // "template_esy4tqm",
      // "#myForm",
      // "8i7i_APkS7sZ9CqPl"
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


      <header className="site-header">
        <div className="top-header">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="top-header-content-box">
                  <marquee direction="left">
                    <p>Admission Open for New Session 2025-26 in Bhartiya Gyan Middle School. <span style={{ color: "white" }}>-50% OFF</span></p>
                  </marquee>

                  {/* <p>Admission Open for New Session 2025-26 in Bhartiya Gyan Middle School. <span>-50% OFF</span></p> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bottom-header">
          <div className="container">
            <div className="row">
              <div className="col-xxl-3 col-lg-2">
                <div className="site-branding">
                  <Link to="/" title="Courseshub">
                    <img src="assets/bb/Bhartiya.png" style={{ width: "100px", height: "100px", marginTop: "30px" }} alt="Courseshub" />
                  </Link>
                </div>
              </div>
              <div className="col-xxl-9 col-lg-10">
                <div className="header-menu">
                  <nav className="main-navigation">
                    <button className="toggle-button">
                      <span />
                    </button>
                    <div className="mobile-menu-box">
                      {/* <div className="search-input for-mobile">
                        <div className="search-input-box">
                          <form>
                            <input type="text" name="search" className="form-input" placeholder="Search Here..." required />
                            <button type="submit" className="sec-btn">
                              <span><img src="assets/images/search-icon.svg" width={18} height={18} alt="Search Icon" /></span>
                            </button>
                          </form>
                        </div>
                      </div> */}
                      <div className="header-menu-container">
                        <ul>
                          <li className="active">
                            <Link to="/" title="Home">Home</Link>
                          </li>
                          <li>
                            <Link to="/about-us" title="About Us">About Us</Link>
                          </li>
                          <li>
                            <Link to="/director-message" title="About Us">Director Message</Link>
                          </li>
                          <li>
                            <Link to="/facility" title="About Us">Facility</Link>
                          </li>
                          <li>
                            <Link to="/activities" title="About Us">Activities</Link>
                          </li>
                          <li>
                            <Link to="/admission" title="About Us">Admission</Link>
                          </li>
                          <li>
                            <Link to="gallery" title="About Us">Gallery</Link>
                          </li>
                          <li>
                            <Link to="blog" title="About Us">Blog</Link>
                          </li>
                          {/* <li className="sub-items">
                            <a to="javascript:void(0);" title="Courses">Director Message</a>
                            <ul className="sub-menu">
                              <li>
                                <a to="courses-grid.html" title="Courses Grid">Facility</a>
                              </li>
                              <li>
                                <a to="courses-list.html" title="Courses List">Courses
                                  List</a>
                              </li>
                              <li>
                                <a to="courses-detail.html" title="Courses Detail">Courses
                                  Detail</a>
                              </li>
                            </ul>
                          </li> */}


                          <li>
                            <Link to="/contact-us" title="Contact Us">Contact Us</Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </nav>
                  {/* <div className="header-btn">
                    <a to="contact-us.html" className="sec-btn" title="Get Started"><span>Get
                      Started</span></a>
                  </div> */}
                  <div className="black-shadow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>



    </>
  )
}

export default Hadear