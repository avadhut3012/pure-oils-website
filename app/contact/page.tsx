"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white p-12 rounded-lg shadow-md max-w-xl mx-auto">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-3xl font-bold text-[var(--dark-brown)] mb-4">Thank You!</h2>
          <p className="text-lg text-gray-600 mb-6">
            Your message has been received. We will get back to you soon.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="text-[var(--olive-green)] hover:text-[var(--golden-amber)] font-semibold"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-[var(--forest-green)] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-200">We would love to hear from you</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-[var(--dark-brown)] mb-6">Get in Touch</h2>
              <p className="text-lg text-gray-600 mb-8">
                Have questions about our products? Need bulk pricing? Fill out the form and we will get back to you.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[var(--dark-brown)] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--golden-amber)] focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[var(--dark-brown)] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--golden-amber)] focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[var(--dark-brown)] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--golden-amber)] focus:border-transparent"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[var(--golden-amber)] text-[var(--dark-brown)] py-3 rounded-lg font-semibold hover:bg-[var(--olive-green)] hover:text-white transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[var(--dark-brown)] mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="bg-[var(--warm-cream)] p-6 rounded-lg">
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">📍</div>
                    <div>
                      <h3 className="font-semibold text-[var(--dark-brown)]">Address</h3>
                      <p className="text-gray-600">123 Oil Street<br />Food City, FC 12345</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--warm-cream)] p-6 rounded-lg">
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">📧</div>
                    <div>
                      <h3 className="font-semibold text-[var(--dark-brown)]">Email</h3>
                      <p className="text-gray-600">info@pureoils.com</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--warm-cream)] p-6 rounded-lg">
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">📞</div>
                    <div>
                      <h3 className="font-semibold text-[var(--dark-brown)]">Phone</h3>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
                <div className="bg-[var(--warm-cream)] p-6 rounded-lg">
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">🕐</div>
                    <div>
                      <h3 className="font-semibold text-[var(--dark-brown)]">Business Hours</h3>
                      <p className="text-gray-600">Mon - Fri: 9AM - 6PM<br />Sat: 10AM - 4PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}