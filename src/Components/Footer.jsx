import React from "react";
import "./Footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaTwitch,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer-center">
      <article className="article">
        <section className="footerTop">
          <img
            src="https://audiomack.com/images/manifest/logo-512.png"
            alt="logo"
            className="mainLogo"
          />

          <div className="socialIcons">
            <FaXTwitter />
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
            <FaTiktok />
            <FaTwitch />
          </div>
        </section>

        <nav className="footerNav">
          <ul>
            <li>ABOUT</li>
            <li>HELP</li>
            <li>BUSINESS INQUIRIES</li>
            <li>STYLEGUIDE</li>
            <li>CREATOR APP</li>
          </ul>
        </nav>

        <section className="footerButtons">
          <div className="wrap">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdHVVF8l9wK0PXHDw2EHnAPDLbxHaD7c5iUg&s"
              alt="logo"
              className="iconBox"
            />
            <div className="btnText">
              <span>Download the</span>
              <strong>Audiomack App</strong>
            </div>
          </div>

          <div className="wrap">
            <img
              src="https://audiomack.com/images/manifest/logo-512.png"
              alt="logo"
              className="btnIcon"
            />
            <div className="btnText">
              <span>Download the</span>
              <strong>Audiomack App</strong>
            </div>
          </div>
        </section>

        <p className="footerDesc">
          Audiomack is an on-demand music streaming and audio discovery platform
          that allows artists and creators to upload limitless music and
          podcasts for listeners through its mobile apps and website.
        </p>

        <div className="footerLinks">
          <ul>
            <li>Legal & DMCA</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Report a Vulnerability</li>
            <li>Do not sell my info</li>
            <li>Your Privacy Rights</li>
          </ul>
        </div>

        <div className="footerCopy">
          ©️ 2026 Audiomack - All Rights Reserved
        </div>
      </article>
    </footer>
  );
};

export default Footer;
