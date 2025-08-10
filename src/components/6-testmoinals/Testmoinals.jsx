import React, { useState } from "react";
import "./testmoinals.css";

const Testimonials = () => {
  const testimonials = [
    {
      img: "/person 1.jpg",
      text: "Lorem ipsum dolor sit amet consectetur. In enim cursus odio accumsan. Id leo urna velit neque mattis id tellus arcu condimentum.",
      name: "John Doe",
      role: "CEO"
    },
    {
      img: "/person 2.jpg",
      text: "Augue dictum dolor elementum convallis dignissim malesuada commodo ultrices. Sed tincidunt ex nec quam tempor.",
      name: "Jane Smith",
      role: "Designer"
    },
    {
      img: "/person 1.jpg",
      text: "Aliquam erat volutpat. Etiam et augue vel ex condimentum bibendum at in odio.",
      name: "Michael Brown",
      role: "Developer"
    },
     {
      img: "/person 2.jpg",
      text: "Augue dictum dolor elementum convallis dignissim malesuada commodo ultrices. Sed tincidunt ex nec quam tempor.",
      name: "Jane Smith",
      role: "Designer"
    },
  ];

  const [current, setCurrent] = useState(0);

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <section className="testimonials">
      <h2>Testimonials</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa nibh lectus netus in.
        Aliquet donec morbi convallis pretium
      </p>

      <div className="slider">
        {testimonials.map((item, index) => {
          let position = "nextSlide";
          if (index === current) {
            position = "activeSlide";
          }
          if (
            index === current - 1 ||
            (current === 0 && index === testimonials.length - 1)
          ) {
            position = "prevSlide";
          }

          return (
            <div key={index} className={`slide ${position}`}>
              <img src={item.img} alt={item.name} className="avatar" />
              <div className="testimonial-text">
                <span className="quote">“</span>
                <p>{item.text}</p>
                <h4>{item.name}</h4>
                <small>{item.role}</small>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dots">
        {testimonials.map((_, index) => (
          <span
            key={index}
            className={`dot ${current === index ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
