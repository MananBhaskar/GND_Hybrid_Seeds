import React, { useState } from 'react';

import { Instagram, Facebook, Mail, ArrowRight, MapPin, Phone, Globe, Share2, Users, Tractor, ChevronDown, ChevronUp } from 'lucide-react';
import './Contact.css';

function Contact() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: "How can I become a distributor?",
      answer: "We are always looking for partners across India. Please fill out the contact form with your business details and location, and our regional manager will get in touch within 48 hours."
    },
    {
      question: "Do you provide technical support for seed sowing?",
      answer: "Yes, our team of agricultural experts provides comprehensive technical support and guidance for optimal seed sowing and crop management."
    },
    {
      question: "What is the minimum order quantity for seeds?",
      answer: "The minimum order quantity depends on the seed variety. Please reach out to our sales team specifying the seeds you are interested in."
    }
  ];

  return (
    <div className="contact-page">
      {/* Contact Hero */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <h1>Get in Touch with<br />Our Experts</h1>
          <p>Empowering Indian farmers with superior hybrid technology.<br />Reach out for sales, technical support, or partnership<br />inquiries.</p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main">
        <div className="contact-container">

          {/* Form Side */}
          <div className="contact-form-side">
            <h2>Send us a Message</h2>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="e.g. Rajesh Kumar" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <div className="phone-input">
                    <span className="country-code">+91</span>
                    <input type="text" placeholder="98765 43210" />
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="rajesh@example.com" />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <div className="select-wrapper" style={{ position: 'relative' }}>
                    <select defaultValue="" style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none', width: '100%' }}>
                      <option value="" disabled hidden>Select state</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="Punjab">Punjab</option>
                      <option value="Haryana">Haryana</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Gujarat">Gujarat</option>
                    </select>
                    <ChevronDown size={20} color="var(--text-gray)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="How can we help you today?" rows="4"></textarea>
              </div>
              <button type="submit" className="btn btn-danger form-submit">Submit Inquiry</button>
            </form>
          </div>

          {/* Info Side */}
          <div className="contact-info-side">
            <div className="info-card">
              <div className="info-icon"><MapPin size={24} color="var(--primary-green)" /></div>
              <div className="info-content">
                <h4>Corporate Office</h4>
                <p>first floor, union bank of india, 4/5, Ext - 2, near Le Palm Apartments, Basant City, Ludhiana, Punjab 141013</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"><Phone size={24} color="var(--primary-green)" /></div>
              <div className="info-content">
                <h4>Call Us</h4>
                <p>+91-836005227<br />+91-7889183001</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon"><Mail size={24} color="var(--primary-green)" /></div>
              <div className="info-content">
                <h4>Email Support</h4>
                <p>gnd.hybrid.seeds@gmail.com</p>
              </div>
            </div>

            <div className="connect-with-us">
              <h5>CONNECT WITH US</h5>
              <div className="social-icons-green">
                <a href="#" className="green-circle"><Instagram size={20} /></a>
                <a href="#" className="green-circle"><Facebook size={20} /></a>
                <a href="#" className="green-circle"><Mail size={20} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact-map">
        <div className="map-badge">
          <div className="map-badge-icon">
            <Tractor size={24} color="white" />
          </div>
          <div className="map-badge-text">
            <strong>GND Hybrid Seeds HQ</strong>
            <span>Ludhiana, Punjab, India</span>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`faq-item ${openFaq === idx ? 'open' : ''}`} onClick={() => setOpenFaq(idx === openFaq ? -1 : idx)}>
              <div className="faq-question">
                <strong>{faq.question}</strong>
                {openFaq === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
              {openFaq === idx && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Contact;
