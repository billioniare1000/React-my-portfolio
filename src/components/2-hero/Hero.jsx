import "./hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        {/* Left Side */}
        <div className="hero-text">
          <p className="intro">Hi I am</p>
          <h3 className="name">EL-sayed <span>Mohamed</span></h3>
          <h1 className="job-title">
            Front-End  <br />  <span>Developer</span>
          </h1>
          <p className="description">
         I’m El-Sayed Mohamed, a Front-End Developer
          and UI/UX Designer passionate about building clean, modern, 
          and user-friendly websites. I combine creativity with 
         technical expertise to craft engaging digital experiences that 
         leave a lasting impression.
          </p>
          <button className="hire-btn">Hire Me</button>
        </div>

        {/* Right Side */}
        <div className="hero-image">
          <div className="avatar-bg">
            <img src="./said-modified.png" alt="avatar" className="avatar" />
          </div>

          <div className="all-icons flex">
            <div className="icon icon-twitter"></div>
            <div className="icon icon-instagram"></div>
            <div className="icon icon-github"></div>
            <div className="icon icon-linkedin"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
