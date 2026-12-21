
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="shaids-footer">

      <div className="footer-top">
        <div className="footer-intro">
          <span className="footer-eyebrow">
            THE FUTURE STARTS HERE
          </span>

          <h2>
            Ideas today.<br />
            <span>Innovation tomorrow.</span>
          </h2>

          <p>
            A community of curious minds, creative thinkers
            and technology enthusiasts building what comes next.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h3>EXPLORE</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#events">Events</a>
            <a href="#achievements">Achievements</a>
          </div>

          <div className="footer-column">
            <h3>DISCOVER</h3>
            <a href="#team">Our Team</a>
            <a href="#categories">Categories</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h3>FOLLOW US</h3>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube ↗</a>
          </div>
        </div>
      </div>

      <div className="footer-giant">
        <span>SHAIDS</span>
        <span className="footer-star">✳</span>
      </div>

      <div className="footer-bottom">
        <div>
          <p>© 2026 SHAIDS · DMCE</p>
          <p>AI & DATA SCIENCE DEPARTMENT</p>
        </div>

        <p className="footer-made">
          MADE WITH CURIOSITY & INNOVATION
        </p>

        <a href="#home">BACK TO TOP ↑</a>
      </div>

    </footer>
  );
};

export default Footer;
