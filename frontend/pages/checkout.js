// pages/checkout.js

import React, { useState, useMemo } from "react";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

// --- MOCK CART DATA AND TOTAL (Simulate fetch from global state) ---
const mockCart = [
  { id: 1, price: 180 },
  { id: 3, price: 195 },
];

const calculateTotal = (cart) =>
  cart.reduce((sum, item) => sum + item.price, 0);

// Placeholder function for global state actions
const mockGlobalState = {
  cart: mockCart,
  clearCart: () => console.log("MOCK: Cart cleared after successful order."),
};
export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = mockGlobalState;
  // Calculate total based on mock cart data
  const cartTotal = useMemo(() => calculateTotal(cart), [cart]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert("Your cart is empty. Please add items before checking out.");
      router.push("/shop");
      return;
    }
    // Simulate order placement
    alert(
      `Order for $${cartTotal.toFixed(
        2
      )} placed successfully! Thank you for your purchase.`
    );

    // Clear the cart in the mock state
    clearCart();

    // Redirect to home or an order confirmation page
    router.push("/");
  };

  return (
    <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
      <Navbar cartCount={cart.length} />

      <main className="grow">
        <div className="container mx-auto py-16 px-4 min-h-screen bg-stone-50">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-serif mb-8 text-center">Checkout</h2>

            {cart.length === 0 ? (
              <div className="text-center text-stone-500">
                <p className="mb-4">You have no items to check out.</p>
                <Link href="/shop" className="text-amber-700 underline">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Contact Information */}
                <div className="bg-white p-6 shadow-md border border-stone-200 rounded-lg">
                  <h3 className="font-bold text-lg mb-4 pb-2 border-b border-stone-100">
                    1. Contact Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      required
                      type="text"
                      placeholder="First Name"
                      className="w-full p-3 border border-stone-300 bg-stone-50 focus:border-amber-700 outline-none"
                    />
                    <input
                      required
                      type="text"
                      placeholder="Last Name"
                      className="w-full p-3 border border-stone-300 bg-stone-50 focus:border-amber-700 outline-none"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email"
                      className="w-full p-3 border border-stone-300 bg-stone-50 md:col-span-2 focus:border-amber-700 outline-none"
                    />
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="bg-white p-6 shadow-md border border-stone-200 rounded-lg">
                  <h3 className="font-bold text-lg mb-4 pb-2 border-b border-stone-100">
                    2. Shipping Address
                  </h3>
                  <div className="space-y-4">
                    <input
                      required
                      type="text"
                      placeholder="Address Line 1"
                      className="w-full p-3 border border-stone-300 bg-stone-50 focus:border-amber-700 outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Apartment, suite, etc. (Optional)"
                      className="w-full p-3 border border-stone-300 bg-stone-50 focus:border-amber-700 outline-none"
                    />
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        required
                        type="text"
                        placeholder="City"
                        className="w-full p-3 border border-stone-300 bg-stone-50 focus:border-amber-700 outline-none"
                      />
                      <input
                        required
                        type="text"
                        placeholder="Postal Code"
                        className="w-full p-3 border border-stone-300 bg-stone-50 focus:border-amber-700 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Button (Mock Payment) */}
                <button
                  type="submit"
                  className="w-full bg-amber-700 text-white py-4 font-bold tracking-widest hover:bg-amber-800 text-lg transition-colors"
                >
                  PAY ${cartTotal.toFixed(2)}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
