import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { portfolioData } from '../data/portfolio';

const Contact = () => {
  const { email, phone, location } = portfolioData.personal;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      try {
        const response = await fetch("https://formspree.io/f/xpzvobkg", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message
          })
        });
        
        if (response.ok) {
          setShowModal(true);
          setFormData({
            name: '',
            email: '',
            subject: '',
            message: '',
          });
        } else {
          alert("Submission failed. Please check the network connection or try again later.");
        }
      } catch (err) {
        console.error(err);
        alert("An error occurred during submission. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Get in touch</span>
          <h2 className="section-title">Contact Me</h2>
          <div className="title-underline"></div>
        </div>

        <div className="grid-2 contact-grid">
          {/* Left Column: Info Cards */}
          <div className="contact-info-panel">
            <h3 className="contact-panel-title">Let's talk about your project</h3>
            <p className="contact-panel-desc">
              Feel free to reach out if you're looking for a developer, have a question, or just want to connect. I'll get back to you as soon as possible.
            </p>

            <div className="contact-cards-list">
              {/* Email Card */}
              <a href={`mailto:${email}`} className="glass-card contact-info-card">
                <div className="contact-card-icon">
                  <FiMail size={20} />
                </div>
                <div className="contact-card-details">
                  <span className="contact-card-label">Email Me</span>
                  <span className="contact-card-value">{email}</span>
                </div>
              </a>

              {/* Phone Card */}
              <a href={`tel:${phone}`} className="glass-card contact-info-card">
                <div className="contact-card-icon">
                  <FiPhone size={20} />
                </div>
                <div className="contact-card-details">
                  <span className="contact-card-label">Call Me</span>
                  <span className="contact-card-value">{phone}</span>
                </div>
              </a>

              {/* Location Card */}
              <div className="glass-card contact-info-card">
                <div className="contact-card-icon">
                  <FiMapPin size={20} />
                </div>
                <div className="contact-card-details">
                  <span className="contact-card-label">My Location</span>
                  <span className="contact-card-value">{location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form Panel */}
          <div className="glass-card contact-form-card">
            <form onSubmit={handleSubmit} noValidate>
              {/* Name Field */}
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  placeholder="John Doe"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="john@example.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              {/* Subject Field */}
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                  placeholder="Project Inquiry"
                />
                {errors.subject && <span className="error-message">{errors.subject}</span>}
              </div>

              {/* Message Field */}
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                  placeholder="Tell me about your project details..."
                ></textarea>
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'} <FaPaperPlane size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Modal Pop-up */}
      {showModal && (
        <div className="modal-overlay">
          <div className="glass-card modal-content anim-slide-up">
            <FiCheckCircle className="modal-success-icon" size={50} />
            <h3 className="modal-title">Thank You!</h3>
            <p className="modal-message">
              Your message has been sent successfully. I will review it and get in touch with you shortly.
            </p>
            <button onClick={() => setShowModal(false)} className="btn btn-primary modal-close-btn">
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
