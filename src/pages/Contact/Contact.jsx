import React, { useState } from 'react';

import { Instagram, Facebook, Mail, ArrowRight, MapPin, Phone, Globe, Share2, Users, Tractor, ChevronDown, ChevronUp } from 'lucide-react';
import { apiUrl } from '../../config/api';
import './Contact.css';

function Contact() {
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    state: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: '', message: '' });

    if (!formData.name || !formData.phone || !formData.state || !formData.message) {
      setSubmitStatus({
        type: 'error',
        message: 'Please fill in your name, phone number, state, and message.',
      });
      return;
    }

    if (formData.phone.length !== 10) {
      setSubmitStatus({
        type: 'error',
        message: 'Please enter a valid 10 digit phone number.',
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(`${apiUrl}/inquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.name,
          phone: formData.phone,
          email: formData.email,
          state: formData.state,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not submit inquiry.');
      }

      setFormData({
        name: '',
        phone: '',
        email: '',
        state: '',
        message: '',
      });
      setSubmitStatus({
        type: 'success',
        message: 'Thank you. Your inquiry has been submitted successfully.',
      });

      // Clear success message after 5 seconds
      setTimeout(() => setSubmitStatus({ type: '', message: '' }), 5000);
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rajesh Kumar"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <div className="phone-input">
                    <span className="country-code">+91</span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="98765 43210"
                      inputMode="numeric"
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="rajesh@example.com"
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <div className="select-wrapper" style={{ position: 'relative' }}>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                      style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none', width: '100%' }}
                    >
                      <option value="" disabled hidden>Select state</option>
                      <option value="Uttar Pradesh">Uttar Pradesh</option>
                      <option value="Punjab">Punjab</option>
                      <option value="Haryana">Haryana</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Andhra Pradesh">Andhra Pradesh</option>
                      <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                      <option value="Assam">Assam</option>
                      <option value="Bihar">Bihar</option>
                      <option value="Chhattisgarh">Chhattisgarh</option>
                      <option value="Goa">Goa</option>
                      <option value="Himachal Pradesh">Himachal Pradesh</option>
                      <option value="Jharkhand">Jharkhand</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Kerala">Kerala</option>
                      <option value="Madhya Pradesh">Madhya Pradesh</option>
                      <option value="Manipur">Manipur</option>
                      <option value="Meghalaya">Meghalaya</option>
                      <option value="Mizoram">Mizoram</option>
                      <option value="Nagaland">Nagaland</option>
                      <option value="Odisha">Odisha</option>
                      <option value="Rajasthan">Rajasthan</option>
                      <option value="Sikkim">Sikkim</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Telangana">Telangana</option>
                      <option value="Tripura">Tripura</option>
                      <option value="Uttarakhand">Uttarakhand</option>
                      <option value="West Bengal">West Bengal</option>
                      <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                      <option value="Chandigarh">Chandigarh</option>
                      <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                      <option value="Ladakh">Ladakh</option>
                      <option value="Lakshadweep">Lakshadweep</option>
                      <option value="Puducherry">Puducherry</option>
                    </select>
                    <ChevronDown size={20} color="var(--text-gray)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you today?"
                  rows="4"
                  required
                ></textarea>
              </div>
              {submitStatus.message && (
                <p className={`form-status ${submitStatus.type}`}>
                  {submitStatus.message}
                </p>
              )}
              <button type="submit" className="btn btn-danger form-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
              </button>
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
                <p>+91-8360052227<br />+91-7889183001</p>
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
                <a href="https://www.instagram.com/_gndhybridseeds_?igsh=MTRkbGRmZTZ5Mm96dA==" className="green-circle"><Instagram size={20} /></a>

                <a href="mailto:gnd.hybrid.seeds@gmail.com" className="green-circle">  <Mail size={20} /></a>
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
