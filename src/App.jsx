import Hero from "./components/2-hero/Hero";
import Header from "./components/1-header/Header";
import Main from "./components/5-main/Main";
import Contact from "./components/7-contact/Contact";
import Footer from "./components/6-footer/Footer";
import { useEffect, useState } from "react";
import About from "./components/3-about/About";
import Services from "./components/4-services/Service";
import Testimonials from "./components/6-testmoinals/Testmoinals";

function App() {
  const [showbutt, setshobutt] = useState(false)
  useEffect(() => {
    window.addEventListener("scroll" , ( ) => {  
      if (window.scrollY > 250) {
        setshobutt(true)
        
      }
      else{
        setshobutt(false)
      }
     } )
  }, [ ])
  
  return (
    <div id="up" className="container">
      <Header />

      <Hero />
       
      <About/>
    
      <Services/>
        <div className="divider" />
      <Main />
      <div className="divider" />
      <Testimonials/>
      <Contact />
      <div className="divider" />
      <Footer />

 
    <a style={{opacity: showbutt? 1 : 0 , transition: "0.8s"}} href="#up">
        <button className="icon-keyboard_arrow_up scroll2Top"></button>
    </a>
    </div>
  );
}

export default App;
