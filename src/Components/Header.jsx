import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <div className="Header">
      <div className="inside">
        <div className="one">
          <img className="img" src="https://audiomack.com/favicon.png" alt="" />{" "}
          audiomack
        </div>
        <div className="two">
          Get plus<span className="plus">+</span>
        </div>
      </div>
      <div className="ph">
        <input type="text" placeholder="Search for artists,Song,albums!" />
      </div>
      <div className="part">
        <div className="h1">
          <h1>DISCOVER</h1>
          <h1>PLAYLIST</h1>
          <h1>ORIGINALS</h1>
        </div>
      </div>
      <div className="inside-1">
        <div className="btn8">Create an account</div>
        <div className="sign-up">SignUp</div>
      </div>
      <div>
        <button className="button">UPLOAD</button>
      </div>
    </div>
  );
};

export default Header;
