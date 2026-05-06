import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero">
      <div className="main">
        <div className="wow">
          <img
            className="image"
            src="https://i.audiomack.com/banner@2x.webp?width=1332"
            alt=""
          />
        </div>
      </div>
      <div className="left">
        <div className="first">
          <div className="h3">The music platform </div>
          <div className="h2">empowering artists.</div>
        </div>
        <div className="p">
          <p className="in-text">
            Audiomack is an artist-first music platform that helps musicians
            reach and engage fans across the world.
          </p>
        </div>
        <div className="click"><button className="button-4">Upload your music for free</button></div>
      </div>
    </div>
  );
};

export default Hero;
