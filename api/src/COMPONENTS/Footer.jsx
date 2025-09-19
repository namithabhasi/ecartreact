import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

function Footer() {
  return (
    <div>
       <footer
      style={{
        background: "linear-gradient(to right, rgba(255, 252, 252, 0.3), rgba(225, 221, 221, 1))",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)", // Safari support
        borderTop: "1px solid rgba(255,255,255,0.2)",
        color: "black",
        textAlign: "center",
        padding: "20px",
        marginTop: "50px"
      }}
    >
      {/* Social Icons */}
      <div style={{ marginBottom: "10px", fontSize: "22px" }}>
        <a href="https://pinterest.com" target="_blank" rel="noreferrer" style={{ margin: "0 10px", color: "black" }}>
          <FaPinterestP />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ margin: "0 10px", color: "black" }}>
          <FaFacebookF />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ margin: "0 10px", color: "black" }}>
          <FaInstagram />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ margin: "0 10px", color: "black" }}>
          <FaLinkedinIn />
        </a>
      </div>

      {/* Copyright */}
      <p style={{ fontSize: "14px", margin: "0" }}>
        © {new Date().getFullYear()} Namitha Bhasi All rights reserved.
      </p>
    </footer>
    </div>
  )
}

export default Footer
