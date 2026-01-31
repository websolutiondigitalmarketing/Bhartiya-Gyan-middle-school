import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import MainLayOut from "./component/MainLayOut";
import { useEffect } from "react";
import Home from "./pages/Home";
import ContactUs from "./pages/contact-us/ContactUs";
import Blog from "./pages/blog/Blog";
import AboutUs from "./pages/about/AboutUs";
import DirectorMessage from "./pages/directormessage/DirectorMessage";
import Gallery from "./pages/gallery/Gallery";
import Facility from "./pages/facility/Facility";
import Admission from "./pages/admission/Admission";
import Activities from "./pages/activities/Activities";


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
function App() {
  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" exact element={<MainLayOut />}>
            <Route index element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/director-message" element={<DirectorMessage />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/facility" element={<Facility />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/activities" element={<Activities />} />
           
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
