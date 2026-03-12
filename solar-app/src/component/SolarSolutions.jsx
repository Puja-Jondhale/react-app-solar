import React from "react";
import "./SolarSolutions.css";

function SolarSolutions() {
  return (
    <div className="solutions-section">

      <div className="overlay">

        <h1 className="title">Our Solar Solutions</h1>
        <p className="subtitle">
          There are many significant benefits to installing residential
          solar panels on your home’s roof.
        </p>

        <div className="solutions-grid">

          <div className="solution-box">
            <h3>Residential Solar Systems</h3>
            <p>
              Power your home with clean energy, cut electricity bills,
              and enjoy long-term savings with reliable solar panels.
            </p>
            <button>Explore Now</button>
          </div>

          <div className="solution-box">
            <h3>Commercial Solar Panels</h3>
            <p>
              Reduce business costs, boost sustainability, and make your
              company future-ready with efficient solar solutions.
            </p>
            <button>Explore Now</button>
          </div>

          <div className="solution-box">
            <h3>Solar Battery Storage</h3>
            <p>
              Store extra energy for use anytime, ensuring backup during
              outages and greater energy independence.
            </p>
            <button>Explore Now</button>
          </div>

          <div className="solution-box">
            <h3>Maintenance and Support</h3>
            <p>
              Keep your system performing at its best with regular
              monitoring, servicing, and expert assistance.
            </p>
            <button>Explore Now</button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default SolarSolutions;