// pages/contact.js

import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would submit data to an API endpoint (e.g., SendGrid, backend handler)
    alert(
      "Thank you! Your message has been sent successfully. We will respond within 24 hours."
    );
    e.target.reset(); // Clear the form
  };

  return (
    <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
      <Navbar cartCount={0} />

      <main className="grow">
        <div className="min-h-screen bg-stone-50">
          {/* Header */}
          <div className="bg-stone-900 text-white py-20 text-center">
            <h1 className="text-4xl font-serif">Contact Us</h1>
            <p className="text-stone-400 mt-2">
              We are here to help with any inquiries.
            </p>
          </div>

          {/* Contact Details & Form */}
          <div className="container mx-auto py-16 px-4 max-w-5xl">
            <div className="grid md:grid-cols-2 gap-12 bg-white p-8 shadow-xl rounded-lg border border-stone-100">
              {/* Information Section */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-stone-800">
                  Get in Touch
                </h3>
                <p className="text-stone-600 mb-8">
                  Whether you have questions about our craftsmanship, materials,
                  or an existing order, please reach out.
                </p>
                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-center text-stone-600">
                    <Mail className="mr-4 text-amber-700 shrink-0" />
                    <div>
                      <p className="font-bold text-sm text-stone-900">
                        Email Support
                      </p>
                      <span>support@leathersteps.com</span>
                    </div>
                  </div>
                  {/* Phone */}
                  <div className="flex items-center text-stone-600">
                    <Phone className="mr-4 text-amber-700 shrink-0" />
                    <div>
                      <p className="font-bold text-sm text-stone-900">
                        Customer Service
                      </p>
                      <span>+1 (555) 123-4567</span>
                    </div>
                  </div>
                  {/* Address */}
                  <div className="flex items-start text-stone-600">
                    <MapPin className="mr-4 text-amber-700 shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-sm text-stone-900">
                        Workshop Address
                      </p>
                      <span>123 Cobbler Lane, Craft City, ST 90210</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form className="space-y-4" onSubmit={handleFormSubmit}>
                <h3 className="text-2xl font-bold mb-4 text-stone-800">
                  Send Us a Message
                </h3>
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full p-3 border border-stone-300 focus:border-amber-700 outline-none bg-stone-50"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  className="w-full p-3 border border-stone-300 focus:border-amber-700 outline-none bg-stone-50"
                />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  required
                  className="w-full p-3 border border-stone-300 focus:border-amber-700 outline-none bg-stone-50"
                ></textarea>
                <button
                  type="submit"
                  className="bg-stone-900 text-white px-8 py-3 font-bold hover:bg-stone-700 transition-colors tracking-wide"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
