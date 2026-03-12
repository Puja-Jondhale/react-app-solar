import { useState, useEffect } from "react";
import "./Header.css";

export default function Header() {

  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {

    const controlNavbar = () => {

      if (window.scrollY > lastScrollY) {
        setShow(false); // hide when scrolling down
      } else {
        setShow(true); // show when scrolling up
      }

      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", controlNavbar);

    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };

  }, [lastScrollY]);

  return (
    <header className={`navbar ${show ? "show" : "hide"}`}>
      
      <div className="nav-container">

        <div className="logo">
          ⚡ Windore
        </div>

        <nav className="nav-menu">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Product</a>
          <a href="#">Services</a>
          <a href="#">Benefits</a>
        </nav>

        <div className="nav-buttons">
          <button className="contact-btn">Contact us</button>
          <button className="register-btn">Registration</button>
        </div>

      </div>

    </header>
  );
}
