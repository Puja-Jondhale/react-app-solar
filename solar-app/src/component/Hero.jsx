import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <p className="tag animate delay1">
          Utility prices have steadily increased
        </p>

        <h1 className="title animate delay2">
          Energy Saving <br /> Renewable Solar
        </h1>

        <p className="subtitle animate delay3">
          We have become a preferred partner to leading biofuel refiners,
          major oil companies, blenders, retailers, and other commodity companies.
        </p>

        <button className="quote-btn animate delay4">
          Get a Free Quote
        </button>

      </div>
    </section>
  );
}