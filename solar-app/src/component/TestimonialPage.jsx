import React, { useState } from "react";
import "./TestimonialPage.css";

function TestimonialPage() {

  const testimonials = [
    {
      name: "Sarah Lane",
      role: "Homeowner",
      text: "Switching to solar was the best decision we made. Our bills dropped instantly and the team made the process stress-free.",
      img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "David Kane",
      role: "Business Owner",
      text: "As a small business owner, reducing overhead was crucial. With solar we save thousands every year.",
      img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Maria Rigo",
      role: "Homeowner",
      text: "From consultation to installation everything was handled professionally. I never thought going solar could be this easy.",
      img: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      name: "James Peter",
      role: "Property Developer",
      text: "The system works perfectly and the after-sales support has been outstanding.",
      img: "https://randomuser.me/api/portraits/men/75.jpg"
    },
    {
      name: "Emma Twice",
      role: "Homeowner",
      text: "The installation was quick and the results were immediate. My electricity bills are nearly cut in half.",
      img: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
      name: "John Mark",
      role: "Engineer",
      text: "Solar energy has been an excellent investment for my home and future.",
      img: "https://randomuser.me/api/portraits/men/40.jpg"
    },
    {
      name: "Olivia Smith",
      role: "Designer",
      text: "The installation team was extremely professional and quick.",
      img: "https://randomuser.me/api/portraits/women/55.jpg"
    },
    {
      name: "Michael Lee",
      role: "Business Owner",
      text: "We reduced our electricity costs significantly after installing solar.",
      img: "https://randomuser.me/api/portraits/men/28.jpg"
    }
  ];

  const cardsPerPage = 4;
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    if (index + cardsPerPage < testimonials.length) {
      setIndex(index + cardsPerPage);
    }
  };

  const prevSlide = () => {
    if (index - cardsPerPage >= 0) {
      setIndex(index - cardsPerPage);
    }
  };

  const visibleCards = testimonials.slice(index, index + cardsPerPage);

  return (
    <div className="testimonial-section">

      <div className="header">

        <h1 className="title">What Our Happy Customers Say</h1>

        <div className="arrows">
          <button onClick={prevSlide} className="arrow">{"<<"}</button>
          <button onClick={nextSlide} className="arrow">{">>"}</button>
        </div>

      </div>

      <div className="testimonial-container">

        {visibleCards.map((item, i) => (
          <div key={i} className="card">

            <img src={item.img} alt={item.name} className="avatar"/>

            <p className="quote">“</p>

            <p className="text">{item.text}</p>

            <h4>{item.name}</h4>
            <span>{item.role}</span>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TestimonialPage;