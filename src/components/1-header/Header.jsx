import { useEffect, useState } from "react";
import "./header.css";

const Header = () => {
  const [showModal, setshowModal] = useState(false);
 
  const [theme, settheme] = useState(localStorage.getItem("currentMode") ?? "dark");
  useEffect(() => {
    if (theme === "light") {
      document.body.classList.remove("dark");

      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");

      document.body.classList.add("dark");
    }
  }, [theme]);

  return (
    <header className=" flex">
      <button
        onClick={() => {
          setshowModal(true);
        }}
        className="menu icon-menu flex"
      >
        {" "}
      </button>
       
<div className="logo-wrapper">
  <p className="logo-background-text">Billionaire</p>
  <div className="profile">
    <img src="/said.jpeg" alt="Profile" />
    <div className="profile-info">
      <p className="name">Front-End</p>
      <p className="role">WEB</p>
    </div>
  </div>
</div>

 


      <nav>
        <ul className="flex">
          <li>
            <a href="">Home</a>
          </li>

          <li>
            <a href="">About</a>
          </li>
          <li>
            <a href="">Services</a>
          </li>
          <li>
            <a href="">Projects</a>
          </li>
           <li>
            <a href="">Testimonials</a>
          </li>
          <li>
            <a href="">Contact</a>
          </li>
        </ul>
      </nav>
    
      <a
  href="/El-Sayed-CV.pdf"
  download
  className="cv-button"
>
  Download CV
</a>
 

     

      <button
        onClick={() => {
          localStorage.setItem(
            "currentMode",
            theme === "dark" ? "light" : "dark"
          );
          settheme(localStorage.getItem("currentMode"));
        }}
        className="mode flex"
      >
       {theme === "dark" ? ( <span className="icon-moon-o"> </span> ) : (<span className="icon-sun"> </span>)}
      </button>

      {showModal && (
        <div className="fixed">
          <ul className="modal ">
            <li>
              <button
                className="icon-close"
                onClick={() => {
                  setshowModal(false);
                }}
              />
            </li>
           <li>
            <a href="">Home</a>
          </li>

          <li>
            <a href="">About</a>
          </li>
          <li>
            <a href="">Services</a>
          </li>
          <li>
            <a href="">Projects</a>
          </li>
           <li>
            <a href="">Testimonials</a>
          </li>
          <li>
            <a href="">Contact</a>
          </li>
          <li>
            <a href="/El-Sayed-CV.pdf" download>Download CV</a>
          </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
