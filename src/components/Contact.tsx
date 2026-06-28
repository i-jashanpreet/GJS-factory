"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageSquare, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    try {
      const response = await fetch("https://formsubmit.co/ajax/gjsmechworks@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "New Inquiry from G&J.S. Website",
          message: formData.message,
        }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        setErrorMessage("Failed to send message. Please try again or email us directly.");
      }
    } catch (err) {
      setErrorMessage("Something went wrong. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#FAF9F5] overflow-hidden">
      {/* Glow effect in background */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-brand-orange/6 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-orange">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground font-sans">
            Start A <span className="text-gradient-blue font-light">Project Collaboration</span>
          </h2>
          <p className="max-w-2xl text-soft-silver font-light text-base sm:text-lg">
            Inquire about wholesale supply, custom spare part manufacturing, or find a dealer near you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 lg:gap-x-16 gap-y-8 items-start">
          {/* Header Row */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <h3 className="text-xl font-bold text-foreground">Factory Headquarters</h3>
            <p className="text-sm text-soft-silver font-light leading-relaxed">
              Connect directly with our engineering sales teams to discuss machinery requirements and procurement.
            </p>
          </div>
          <div className="lg:col-span-7 hidden lg:block" />

          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Detail 1: Address */}
            <div className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/60 shadow-sm">
              <MapPin className="text-brand-blue flex-shrink-0 mt-1" size={20} />
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold font-mono uppercase text-soft-silver/80">Factory Address</span>
                <span className="text-sm text-foreground font-medium leading-relaxed">
                  St.no. 1, Azad nagar,<br />
                  New Shimlapuri, Ludhiana, Punjab
                </span>
              </div>
            </div>

            {/* Detail 2: Phone */}
            <div className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/60 shadow-sm">
              <Phone className="text-brand-orange flex-shrink-0 mt-1" size={20} />
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold font-mono uppercase text-soft-silver/80">Direct Lines</span>
                <a href="tel:+919988023982" className="text-sm text-foreground hover:text-brand-blue transition-colors font-medium">
                  +91 99880-23982
                </a>
                <a href="tel:+919814433982" className="text-sm text-soft-silver hover:text-brand-blue transition-colors font-light">
                  +91 98144-33982
                </a>
              </div>
            </div>

            {/* Detail 3: Email */}
            <div className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/60 shadow-sm">
              <Mail className="text-brand-blue flex-shrink-0 mt-1" size={20} />
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold font-mono uppercase text-soft-silver/80">Electronic Mail</span>
                <a href="mailto:gjsmechworks@gmail.com" className="text-sm text-foreground hover:text-brand-blue transition-colors font-medium">
                  gjsmechworks@gmail.com
                </a>
              </div>
            </div>

            {/* Direct WhatsApp Call */}
            <a
              id="contact-whatsapp-btn"
              href="https://wa.me/919988023982?text=Hello%20G%20%26%20J.S.%20Mechanical%20Works%2C%20I%20have%20an%20industrial%20machinery%20inquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl text-sm font-semibold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#20ba5a] transition-all duration-300 shadow-md shadow-[#25D366]/10 hover:scale-105"
            >
              <MessageSquare size={18} />
              <span>Chat with Sales on WhatsApp</span>
            </a>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Contact Form */}
            <div className="p-8 rounded-3xl glassmorphism border border-[#D4AF37]/15">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name-input" className="text-[10px] font-bold font-mono uppercase text-soft-silver/90">
                      Your Name
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-stone-200 focus:border-brand-blue focus:glow-blue rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none transition-all duration-300"
                      placeholder="e.g. John Doe"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email-input" className="text-[10px] font-bold font-mono uppercase text-soft-silver/90">
                      Email Address
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-stone-200 focus:border-brand-blue focus:glow-blue rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none transition-all duration-300"
                      placeholder="e.g. john@company.com"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject-input" className="text-[10px] font-bold font-mono uppercase text-soft-silver/90">
                    Subject
                  </label>
                  <input
                    id="subject-input"
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-white border border-stone-200 focus:border-brand-blue focus:glow-blue rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none transition-all duration-300"
                    placeholder="e.g. Inquiry regarding Sellopal S700 bulk order"
                  />
                </div>

                {/* Message Input */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message-input" className="text-[10px] font-bold font-mono uppercase text-soft-silver/90">
                    Message
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-white border border-stone-200 focus:border-brand-blue focus:glow-blue rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none transition-all duration-300 resize-none"
                    placeholder="Provide details about your factory capacity or spares needed..."
                  />
                </div>

                {/* Submit button */}
                <button
                  id="submit-contact-form"
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 py-4 w-full rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-foreground hover:bg-brand-orange transition-all duration-300 disabled:opacity-50 shadow-md"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send size={14} />
                    </>
                  )}
                </button>

                {/* Success alert message */}
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-brand-blue/10 border border-brand-blue/20 text-center text-xs font-semibold text-foreground uppercase tracking-wider"
                  >
                    Transmission Complete. Our sales engineer will follow up shortly.
                  </motion.div>
                )}

                {/* Error alert message */}
                {errorMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center text-xs font-semibold text-red-600 uppercase tracking-wider"
                  >
                    {errorMessage}
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
