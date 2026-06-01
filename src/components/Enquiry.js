import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Enquiry.css";

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const [dialog, setDialog] = useState({ show: false, type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      return { type: "error", message: "Full Name is required" };
    }
    if (!formData.company.trim()) {
      return { type: "error", message: "Company is required" };
    }
    if (!formData.email && !formData.phone) {
      return {
        type: "error",
        message: "Please enter Email OR Phone Number",
      };
    }
    if (!formData.message.trim()) {
      return { type: "error", message: "Message cannot be empty" };
    }
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateForm();

    if (error) {
      setDialog({ show: true, type: "error", message: error.message });
    } else {
      // 🔹 Send email using EmailJS
      emailjs
        .send(
          "service_pz3vf3c",   // Replace with EmailJS Service ID
          "template_kfvigua",  // Replace with EmailJS Template ID
          formData,
          "P-vJedJxL7jEMAtHQ"    // Replace with EmailJS Public Key
        )
        .then(
          () => {
            setDialog({
              show: true,
              type: "success",
              message: "✅ Thank you for choosing us! We’ll get back to you shortly.",
            });
            setFormData({ name: "", company: "", email: "", phone: "", message: "" });
          },
          () => {
            setDialog({
              show: true,
              type: "error",
              message: "❌ Failed to send enquiry. Please try again later.",
            });
          }
        );
    }
  };

  const closeDialog = () => setDialog({ show: false, type: "", message: "" });

  return (
    <div className="enquiry-container">
      <div className="enquiry-card">
        <h2 className="enquiry-title">Enquiry Form</h2>
        <p className="enquiry-subtitle">
          Share your details and we’ll get back to you shortly
        </p>

        <form className="enquiry-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Company</label>
            <input
              type="text"
              name="company"
              placeholder="Enter your company name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>
              Email Address{" "}
              <span className="optional">(optional if phone is entered)</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>
              Phone Number{" "}
              <span className="optional">(optional if email is entered)</span>
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Write your enquiry here..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Submit Enquiry
          </button>
        </form>
      </div>

      {/* Dialog Box */}
      {dialog.show && (
        <div className="dialog-overlay">
          <div
            className={`dialog-box ${
              dialog.type === "success" ? "success-dialog" : "error-dialog"
            }`}
          >
            <p>{dialog.message}</p>
            <button onClick={closeDialog} className="dialog-close">
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
