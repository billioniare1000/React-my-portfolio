import "./about.css";

const About = () => {
  return (
    <section className="about flex">
       <div className="avatar-bg">
            <img src="./said-modified.png" alt="avatar" className="avatar" />
          </div>

      <div className="about-content">
        <h2>About Me</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh
          lectus netus in. Aliquet donec morbi convallis pretium. Turpis tempus
          pharetra.
        </p>

       <div className="skill" style={{ 
// @ts-ignore
       "--val": "90%" }}>
  <p>React</p>
  <input type="range" value="90" max="100" readOnly />
</div>

<div className="skill" style={{ 
// @ts-ignore
"--val": "85%" }}>
  <p>Website Design</p>
  <input type="range" value="85" max="100" readOnly />
</div>

<div className="skill" style={{
// @ts-ignore
"--val": "75%" }}>
  <p>Git Hup</p>
  <input type="range" value="75" max="100" readOnly />
</div>

<div className="skill" style={{ 
// @ts-ignore
"--val": "95%" }}>
  <p>FiGma</p>
  <input type="range" value="95" max="100" readOnly />
</div>

      </div>
    </section>
  );
};

export default About;
