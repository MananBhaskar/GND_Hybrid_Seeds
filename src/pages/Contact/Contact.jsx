import React, { useState } from 'react';

import { Instagram, Facebook, Mail, ArrowRight, MapPin, Phone, Globe, Share2, Users, Tractor, ChevronDown, ChevronUp } from 'lucide-react';
import './Contact.css';

function Contact() {
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
<<<<<<< HEAD
    name: '',
    phone: '',
    email: '',
    state: '',
    message: ''
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return; // basic validation
    
    // Save to localStorage
    const existingSubmissions = JSON.parse(localStorage.getItem('contact_submissions')) || [];
    const newSubmission = {
      ...formData,
      id: Date.now(),
      date: new Date().toISOString()
    };
    localStorage.setItem('contact_submissions', JSON.stringify([newSubmission, ...existingSubmissions]));
    
    // Reset and show success msg
    setFormData({ name: '', phone: '', email: '', state: '', message: '' });
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
  };
=======
    fullName: '',
    phone: '',
    email: '',
    state: '',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
>>>>>>> a1cbc8371e6ef1fc879409efc401e01de23c3f15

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

    if (!formData.fullName || !formData.phone || !formData.state || !formData.message) {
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
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Could not submit inquiry.');
      }

      setFormData({
        fullName: '',
        phone: '',
        email: '',
        state: '',
        message: '',
      });
      setSubmitStatus({
        type: 'success',
        message: 'Thank you. Your inquiry has been submitted successfully.',
      });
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
<<<<<<< HEAD
              {submitSuccess && (
                <div style={{ padding: '1rem', backgroundColor: '#dcfce3', color: '#166534', borderRadius: '8px', marginBottom: '1rem', border: '1px solid #bbf7d0' }}>
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Rajesh Kumar" required />
=======
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Rajesh Kumar"
                    required
                  />
>>>>>>> a1cbc8371e6ef1fc879409efc401e01de23c3f15
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <div className="phone-input">
                    <span className="country-code">+91</span>
<<<<<<< HEAD
                    <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="98765 43210" />
=======
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="98765 43210"
                      inputMode="numeric"
                      required
                    />
>>>>>>> a1cbc8371e6ef1fc879409efc401e01de23c3f15
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
<<<<<<< HEAD
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="rajesh@example.com" required />
=======
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="rajesh@example.com"
                  />
>>>>>>> a1cbc8371e6ef1fc879409efc401e01de23c3f15
                </div>
                <div className="form-group">
                  <label>State</label>
                  <div className="select-wrapper" style={{ position: 'relative' }}>
<<<<<<< HEAD
                    <select name="state" value={formData.state} onChange={handleChange} style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none', width: '100%' }}>
=======
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                      style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none', width: '100%' }}
                    >
>>>>>>> a1cbc8371e6ef1fc879409efc401e01de23c3f15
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
<<<<<<< HEAD
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you today?" rows="4" required></textarea>
=======
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you today?"
                  rows="4"
                  required
                ></textarea>
>>>>>>> a1cbc8371e6ef1fc879409efc401e01de23c3f15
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
