import React from 'react'
import HomeBanner from './home/HomeBanner'
import HomeAbout from './home/HomeAbout'
import Testimonial from './home/Testimonial'
import HomeMission from './home/HomeMission'
import LatestBlogs from './home/LatestBlogs'
import HomeGallery from './home/HomeGallery'
import OurTeam from './home/OurTeam'
import SliderHomeBanner from '../component/slidercomponent/SliderHomeBanner'
import TopResult from './home/TopResult'
import HomeDirectorMessage from './home/HomeDirectorMessage'



const Home = () => {
  return (
    <>

      {/* <HomeBanner /> */}
      <SliderHomeBanner />
      <HomeAbout />
      <HomeGallery />
      <HomeMission />
      <HomeDirectorMessage />
      <OurTeam />
      <Testimonial />
      <LatestBlogs />
      {/* <TopResult /> */}
    </>
  )
}

export default Home