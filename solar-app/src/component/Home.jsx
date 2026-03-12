import React from "react";
import "./Home.css";

function Home() {
  return (
    <section className="solar-section">

      <div className="solar-container">

        <div className="solar-header">

          <div className="solar-title">
            <h1>
              Why Choose <br />
              Residential Solar <br />
              Panels?
            </h1>
          </div>

          <div className="solar-desc">
            <p>
              There are many significant benefits to installing residential solar panels
              on your home’s roof. With minimal maintenance and long-term reliability,
              residential solar is an excellent choice for those seeking both financial
              and ecological benefits.
            </p>
          </div>

        </div>

        <div className="line"></div>

        <div className="solar-grid">

          <div className="solar-box">
            <h3>Cost Saving</h3>
            <p>
              Solar energy can significantly reduce electricity bills over time,
              offering long-term savings on utility costs.
            </p>
          </div>

          <div className="solar-box">
            <h3>Environmental Benefits</h3>
            <p>
              Solar power is a clean, renewable energy source that reduces carbon
              footprint and helps combat climate change.
            </p>
          </div>

          <div className="solar-box">
            <h3>Energy Independence</h3>
            <p>
              Solar panels provide homeowners with more control over their energy usage,
              reducing reliance on traditional energy sources.
            </p>
          </div>

          <div className="solar-box">
            <h3>Increased Home Value</h3>
            <p>
              Homes with solar panels typically sell at a premium and are more
              attractive to eco-conscious buyers.
            </p>
          </div>

          <div className="solar-box">
            <h3>Government Incentives</h3>
            <p>
              Many governments offer incentives, rebates, and tax credits for installing
              solar panels, making it more affordable.
            </p>
          </div>

          <div className="solar-box">
            <h3>Long-Term Reliability</h3>
            <p>
              Solar panels have minimal maintenance requirements and often come with
              warranties lasting 25 years.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Home;