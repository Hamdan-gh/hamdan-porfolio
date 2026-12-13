import React, { useState } from "react";
import Fade from "../animations/Fade";
import "./Contact.scss";
import { contactInfo } from "../../portfolio";
import SocialMedia from "../socialMedia/SocialMedia";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [formStatus, setFormStatus] = useState({
    submitting: false,
    submitted: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitting: true, submitted: false, error: null });

    try {
      // Check if Formspree endpoint is configured
      const formspreeEndpoint = process.env.REACT_APP_FORMSPREE_ENDPOINT;

      if (formspreeEndpoint) {
        const response = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          setFormStatus({ submitting: false, submitted: true, error: null });
          setFormData({ name: "", email: "", subject: "", message: "" });
        } else {
          throw new Error("Failed to send message");
        }
      } else {
        // Fallback to mailto
        const mailtoLink = `mailto:${contactInfo.email_address}?subject=${encodeURIComponent(
          formData.subject
        )}&body=${encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
        )}`;
        window.location.href = mailtoLink;
        setFormStatus({ submitting: false, submitted: true, error: null });
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      setFormStatus({
        submitting: false,
        submitted: false,
        error: "Failed to send message. Please try again."
      });
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email_address);
    alert("Email copied to clipboard!");
  };

  return (
    <div className="contact-main" id="contact">
      <div className="container section">
        <Fade bottom duration={1000} distance="40px">
          <div className="contact-header">
            <h1 className="section-title">{contactInfo.title}</h1>
            <p className="section-subtitle">{contactInfo.subtitle}</p>
          </div>
        </Fade>

        <div className="contact-container">
          <Fade left duration={1000} distance="40px">
            <div className="contact-info">
              <div className="contact-info-card">
                <div className="contact-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <h3>Email</h3>
                <p>{contactInfo.email_address}</p>
                <button className="copy-btn" onClick={copyEmail}>
                  <i className="fas fa-copy"></i>
                  Copy Email
                </button>
              </div>

              {contactInfo.number && (
                <div className="contact-info-card">
                  <div className="contact-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <h3>Phone</h3>
                  <p>{contactInfo.number}</p>
                </div>
              )}

              <div className="contact-info-card">
                <div className="contact-icon">
                  <i className="fas fa-share-alt"></i>
                </div>
                <h3>Social Media</h3>
                <SocialMedia />
              </div>
            </div>
          </Fade>

          <Fade right duration={1000} distance="40px">
            <div className="contact-form-container">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What is this about?"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  disabled={formStatus.submitting}
                >
                  {formStatus.submitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Sending...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      Send Message
                    </>
                  )}
                </button>

                {formStatus.submitted && (
                  <div className="form-message success">
                    <i className="fas fa-check-circle"></i>
                    Message sent successfully! I'll get back to you soon.
                  </div>
                )}

                {formStatus.error && (
                  <div className="form-message error">
                    <i className="fas fa-exclamation-circle"></i>
                    {formStatus.error}
                  </div>
                )}
              </form>
            </div>
          </Fade>
        </div>
      </div>
    </div>
  );
};

export default Contact;
