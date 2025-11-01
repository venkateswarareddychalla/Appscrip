"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import "../App.css"

export default function Footer() {
  const [expandedSections, setExpandedSections] = useState({
    brand: false,
    quickLinks: false,
    followUs: false,
  })

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <footer className="footer">
      <div className="footer-wrapper">
        {/* FIRST ROW - Newsletter + Contact Info */}
        <div className="footer-top">
          <div className="footer-container">
            <div className="footer-row">
              {/* Left: Newsletter */}
              <div className="footer-newsletter">
                <h3 className="footer-subtitle">BE THE FIRST TO KNOW</h3>
                <p className="footer-text">Sign up for updates from mettà muse.</p>
                <div className="footer-input-group">
                  <input
                    type="email"
                    placeholder="Enter your e-mail..."
                    className="footer-input"
                  />
                  <button className="footer-btn">SUBSCRIBE</button>
                </div>
              </div>

              {/* Right: Contact + Currency */}
              <div className="footer-contact-currency">
                {/* Contact Us */}
                <div className="footer-contact">
                  <h3 className="footer-subtitle">CONTACT US</h3>
                  <div className="footer-contact-details">
                    <p>+44 221 133 5360</p>
                    <p>customercare@mettamuse.com</p>
                  </div>
                </div>

                {/* Currency */}
                <div className="footer-currency">
                  <h3 className="footer-subtitle">CURRENCY</h3>
                  <div className="footer-currency-info">
                    <span>🌐</span>
                    <span>• USD</span>
                  </div>
                  <p className="footer-currency-note">
                    Transactions will be completed in Euros and a currency reference is available on hover.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECOND ROW - Links + Social + Payment */}
        <div className="footer-links-wrapper">
          <div className="footer-container">
            <div className="footer-links-row">
              {/* Left Section: mettà muse and Quick Links */}
              <div className="footer-left-section">
                {/* mettà muse */}
                <div className="footer-column">
                  <h2 className="footer-heading">mettà muse</h2>
                  <ul className="footer-list">
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Stories</a></li>
                    <li><a href="#">Artisans</a></li>
                    <li><a href="#">Boutiques</a></li>
                    <li><a href="#">Contact Us</a></li>
                    <li><a href="#">EU Compliances Docs</a></li>
                  </ul>
                </div>

                {/* Quick Links */}
                <div className="footer-column">
                  <h3 className="footer-subtitle">QUICK LINKS</h3>
                  <ul className="footer-list">
                    <li><a href="#">Orders & Shipping</a></li>
                    <li><a href="#">Join/Login as a Seller</a></li>
                    <li><a href="#">Payment & Pricing</a></li>
                    <li><a href="#">Return & Refunds</a></li>
                    <li><a href="#">FAQs</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Terms & Conditions</a></li>
                  </ul>
                </div>
              </div>

              {/* Right Section: Follow Us and Payment Methods */}
              <div className="footer-right-section">
                <div className="footer-social-payment-wrapper">
                  {/* Follow Us */}
                  <div className="footer-column">
                    <h3 className="footer-subtitle">FOLLOW US</h3>
                    <div className="footer-social">
                      <a href="#" className="social-icon">f</a>
                      <a href="#" className="social-icon">in</a>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div className="footer-column">
                    <h3 className="footer-subtitle">mettà muse ACCEPTS</h3>
                    <div className="footer-payments">
                      <div className="pay pay-white">G Pay</div>
                      <div className="pay pay-red">●</div>
                      <div className="pay pay-white-blue">PP</div>
                      <div className="pay pay-blue">AX</div>
                      <div className="pay pay-black">AP</div>
                      <div className="pay pay-purple">GPay</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE VERSION */}
        <div className="footer-mobile">
          {/* Newsletter */}
          <div className="mobile-section">
            <h3>BE THE FIRST TO KNOW</h3>
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. this is simply dummy text.
            </p>
            <div className="footer-input-group">
              <input type="email" placeholder="Enter your e-mail..." className="footer-input" />
              <button className="footer-btn">SUBSCRIBE</button>
            </div>
          </div>

          {/* Call Us */}
          <div className="mobile-section">
            <h3>CALL US</h3>
            <p>+44 221 133 5360</p>
            <p>customercare@mettamuse.com</p>
          </div>

          {/* Currency */}
          <div className="mobile-section">
            <h3>CURRENCY</h3>
            <div className="footer-currency-info">
              <span>🌐</span>
              <span>• USD</span>
            </div>
          </div>

          {/* Collapsible Sections */}
          <div className="mobile-collapsible">
            <button onClick={() => toggleSection("brand")} className="collapse-btn">
              mettà muse
              <ChevronDown
                size={16}
                className={`chevron ${expandedSections.brand ? "rotated" : ""}`}
              />
            </button>
            {expandedSections.brand && (
              <ul className="collapse-list">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Stories</a></li>
                <li><a href="#">Artisans</a></li>
                <li><a href="#">Boutiques</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">EU Compliances Docs</a></li>
              </ul>
            )}
          </div>

          <div className="mobile-collapsible">
            <button onClick={() => toggleSection("quickLinks")} className="collapse-btn">
              QUICK LINKS
              <ChevronDown
                size={16}
                className={`chevron ${expandedSections.quickLinks ? "rotated" : ""}`}
              />
            </button>
            {expandedSections.quickLinks && (
              <ul className="collapse-list">
                <li><a href="#">Orders & Shipping</a></li>
                <li><a href="#">Join/Login as a Seller</a></li>
                <li><a href="#">Payment & Pricing</a></li>
                <li><a href="#">Return & Refunds</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
              </ul>
            )}
          </div>
            
          <div className="mobile-social-payment-wrapper">
            <div className="mobile-collapsible">
              <button onClick={() => toggleSection("followUs")} className="collapse-btn">
                FOLLOW US
                <ChevronDown
                  size={16}
                  className={`chevron ${expandedSections.followUs ? "rotated" : ""}`}
                />
              </button>
              {expandedSections.followUs && (
                <div className="footer-social">
                  <a href="#" className="social-icon">f</a>
                  <a href="#" className="social-icon">in</a>
                </div>
              )}
            </div>

            {/* Payment */}
            <div className="mobile-section">
              <h3>mettà muse ACCEPTS</h3>
              <div className="footer-payments">
                <div className="pay pay-white">G Pay</div>
                <div className="pay pay-red">●</div>
                <div className="pay pay-white-blue">PP</div>
                <div className="pay pay-blue">AX</div>
                <div className="pay pay-black">AP</div>
                <div className="pay pay-purple">GPay</div>
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="footer-copy">
          <p>Copyright © 2023 mettamuse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
