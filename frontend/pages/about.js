// pages/about.js

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
      <Navbar cartCount={0} />

      <main className="grow">
        <div className="min-h-screen bg-stone-50">
          {/* Hero Header */}
          <div className="bg-stone-900 text-white py-20 text-center">
            <h1 className="text-4xl font-serif">Our Story</h1>
            <p className="text-stone-400 mt-2">Crafting quality since 1985.</p>
          </div>

          {/* Content Section */}
          <div className="container mx-auto py-16 px-4 max-w-4xl">
            <div className="prose prose-stone mx-auto">
              <h2 className="text-3xl font-serif text-stone-900 mb-6">
                The Legacy of Leather Steps
              </h2>

              <p className="text-xl leading-relaxed text-stone-700 mb-8">
                Founded in **1985**, Leather Steps began as a small, passionate
                workshop in a basement. Our mission was simple: create shoes
                that last a lifetime and look better with age—a commitment to
                quality over quantity that defines every pair we make.
              </p>

              {/* Image Gallery */}
              <div className="grid md:grid-cols-2 gap-8 my-12">
                <div className="bg-stone-200 h-64 shadow-md">
                  <Image
                    src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=800"
                    alt="Cobbler working on shoe"
                    width="500"
                    height="500"
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <div className="bg-stone-200 h-64 shadow-md">
                  <Image
                    src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800"
                    alt="Various leather boots"
                    width="500"
                    height="500"
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 mt-10 text-stone-800">
                Uncompromising Craftsmanship
              </h3>
              <p className="text-stone-600 mb-4">
                We use only the finest **full-grain leather**, sourced ethically
                from sustainable tanneries. Every shoe is constructed with the
                utmost care, often utilizing the **Goodyear Welt** construction
                method—a labor-intensive process that allows the shoe to be
                resoled repeatedly, ensuring decades of wear.
              </p>

              <h3 className="text-2xl font-bold mb-4 mt-10 text-stone-800">
                Our Promise
              </h3>
              <p className="text-stone-600">
                A pair of Leather Steps is not just footwear; it is an investment.
                We promise **superior durability**, timeless style, and a fit
                that literally molds to your foot over time, becoming uniquely
                yours. We believe in slow fashion and products built to last.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
