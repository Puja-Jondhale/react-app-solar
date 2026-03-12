import React, { useState } from "react";
import "./Process.css";

function Process() {

  const [active, setActive] = useState(0);

  const steps = [
    {
      title: "Free Consultation",
      text: "Our experts assess your home or business energy needs, location, and budget to design a solar plan tailored just for you.",
      tags: ["Expert Guidance", "Energy Audit"]
    },
    {
      title: "Custom Design",
      text: "We create a smart solar system layout that maximizes efficiency and blends seamlessly with your property.",
      tags: ["Smart Layout", "High Efficiency"]
    },
    {
      title: "Professional Installation",
      text: "Certified technicians install your solar panels quickly and safely, ensuring top-quality performance from day one.",
      tags: ["Hassle-Free Setup", "Certified Experts"]
    },
    {
      title: "Save & Enjoy",
      text: "Once your system is live, you start lowering bills and enjoying clean renewable energy.",
      tags: ["Lower Costs", "Clean Energy"]
    }
  ];

  return (
    <section className="process-section">

      <div className="process-top">

        <div className="process-title">
          <h1>
            Simple Process.<br/>
            Maximum Efficiency.
          </h1>
        </div>

        <div className="process-text">
          <p>
            We make switching to solar easy with a clear,
            hassle-free process designed to save you time,
            money, and energy.
          </p>

          <span className="scroll-text">
            Keep Scrolling to Explore »
          </span>
        </div>

      </div>

      <div className="process-cards">

        {steps.map((step, index) => (
          <div
            key={index}
            className={`card ${active === index ? "active" : ""}`}
            onMouseEnter={() => setActive(index)}
          >

            <h2>{step.title}</h2>

            <p className="card-text">{step.text}</p>

            <div className="tags">
              {step.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Process;