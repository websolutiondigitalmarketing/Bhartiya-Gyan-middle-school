import React from 'react'
import SliderTopResult from '../../component/slidercomponent/SliderTopResult'

const TopResult = () => {
    return (
        <>

            <section className="best-instructor-sec">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="sec-title text-center">
                                <span className="sub-title" style={{ textTransform: "capitalize" }}>Bhartiya Gyan Middle School</span>
                                <h2 className="h2-title">Top Result</h2>
                            </div>
                        </div>
                    </div>
                    <div className="" data-wow-duration="0.8s" data-wow-delay="0.2s">
                        <div className="">
                            <div className="" aria-live="off" >

                                <section className="result-box" >
                                    <div className="container">
                                        <div className="row justify-content-center">
                                            <div className="col-md-8">
                                                <div className="table-responsive">
                                                    <table className="table table-bordered mb-0">
                                                        <thead>
                                                            <tr>
                                                                <th scope="col">Student Name</th>
                                                                <th scope="col">Class</th>
                                                                <th scope="col">Percentage</th>
                                                                <th scope="col">Session</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            <tr>
                                                                <td>Prakash Soni (Maths)</td>
                                                                <td>12th</td>
                                                                <td>93%</td>
                                                                <td>2023-24</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Kanhaiya Gupta (Comm.)</td>
                                                                <td>12th</td>
                                                                <td>87.2%</td>
                                                                <td>2023-24</td>
                                                            </tr>
                                                            <tr>
                                                                <td>Vivek Sondhiya (Bio)</td>
                                                                <td>12th</td>
                                                                <td> 85%</td>
                                                                <td>2023-24</td>
                                                            </tr>
                                                            <tr>
                                                                <td> Shivendra Singh (Bio)</td>
                                                                <td>12th</td>
                                                                <td>84.6%</td>
                                                                <td>2023-24</td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                                <br />
                                <SliderTopResult />
                            </div >
                        </div >
                    </div >
                </div >
            </section >
            <br />





        </>
    )
}

export default TopResult