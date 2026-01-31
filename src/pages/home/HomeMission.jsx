import React from 'react'

const HomeMission = () => {
    return (
        <>

            <section className="top-category-list-sec sec-space" style={{marginTop:"-122px"}}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="sec-title text-center">
                                <h2 className="h2-title mt-lg-5">Mission & Vision</h2>
                            </div>
                        </div>
                    </div>
                    <div className="row top-category-list-row">
                        <div className="col-xl-6 col-md-6">
                            <div className="category-list-box wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.3s">
                                <div className="category-list-icon">
                                    <img src="assets/images/category-icon-1.svg" className="category-icon" width={50} height={55} alt="Category Icon" />
                                    <img src="assets/images/category-hover-icon-1.svg" className="category-icon hover-icon" width={50} height={55} alt="Category Icon" />
                                </div>
                                <div className="category-list-text">
                                    <a href="courses-grid.html" title="Design & Learn Art">
                                        <h4 className="h4-title">Mission</h4>
                                    </a>
                                    <p>By offering a wide range of academic and extracurricular activities, we foster and support each child's inherent potential. Our goal is always the child's complete development of personality.</p>
                                </div>
                            </div>
                        </div>
                        {/* <div className="col-xl-4 col-md-6">
                            <div className="category-list-box wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.4s">
                                <div className="category-list-icon">
                                    <img src="assets/images/category-icon-2.svg" className="category-icon" width={50} height={50} alt="Category Icon" />
                                    <img src="assets/images/category-hover-icon-2.svg" className="category-icon hover-icon" width={50} height={50} alt="Category Icon" />
                                </div>
                                <div className="category-list-text">
                                    <a href="courses-grid.html" title="Learn Data Science">
                                        <h4 className="h4-title">Learn Data Science</h4>
                                    </a>
                                    <p>05 Courses</p>
                                </div>
                            </div>
                        </div> */}
                        <div className="col-xl-6 col-md-6">
                            <div className="category-list-box wow fadeup-animation" data-wow-duration="0.8s" data-wow-delay="0.5s">
                                <div className="category-list-icon">
                                    <img src="assets/images/category-icon-3.svg" className="category-icon" width={51} height={49} alt="Category Icon" />
                                    <img src="assets/images/category-hover-icon-3.svg" className="category-icon hover-icon" width={51} height={49} alt="Category Icon" />
                                </div>
                                <div className="category-list-text">
                                    <a href="courses-grid.html" title="Business Strategy">
                                        <h4 className="h4-title">Vision</h4>
                                    </a>
                                    <p>With progressive and constructive development, we hope to create an inspirational community of high achievers, critical thinkers, and kindhearted people.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default HomeMission