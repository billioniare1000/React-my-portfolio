 
import "./footer.css";
const Footer = () => {
  return (
    <footer className="flex">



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
            <div className="all-icons flex">
            <div className="icon icon-twitter"></div>
            <div className="icon icon-instagram"></div>
            <div className="icon icon-github"></div>
            <div className="icon icon-linkedin"></div>
          </div>

      <p>© 2025 <span> EL-Sayed EL-Gayed </span>. All rights reserved.</p>


      
    </footer>
  );
};

export default Footer;
