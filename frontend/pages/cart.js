// pages/cart.js

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ShoppingCart, Trash2, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

// --- MOCK DATA (Simulate items added to cart) ---
// In a real app, this cart state would come from global state.
const initialMockCart = [
  {
    id: 1,
    name: "Oxford Classic",
    price: 180,
    category: "Formal",
    image:
      "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Derby Brogue",
    price: 195,
    category: "Formal",
    image:
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&q=80&w=800",
  },
];

export default function CartPage() {
  const [cart, setCart] = useState(initialMockCart);

  // Cart Logic
  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  // Calculate Total
  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  return (
    <div className="font-sans antialiased text-stone-800 bg-stone-50 min-h-screen flex flex-col">
      <Navbar cartCount={cart.length} />

      <main className="grow">
        <div className="container mx-auto py-16 px-4 min-h-screen bg-stone-50">
          <h2 className="text-3xl font-serif mb-8 text-center">
            Shopping Cart
          </h2>

          {/* Empty Cart Message */}
          {cart.length === 0 ? (
            <div className="text-center text-stone-500 pt-10">
              <ShoppingCart size={48} className="mx-auto text-stone-300 mb-4" />
              <p className="mb-4 text-lg">Your cart is empty.</p>
              <Link
                href="/shop"
                className="text-amber-700 underline font-bold hover:text-amber-800"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
              {/* Cart Items List */}
              <div className="md:col-span-2 space-y-4">
                {cart.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="flex gap-4 p-4 bg-white shadow-sm border border-stone-100 items-center"
                  >
                    {/* Item Image */}
                    <Link
                      href={`/product/${item.id}`}
                      className="w-24 h-24 bg-stone-200 shrink-0"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width="500"
                        height="500"
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    {/* Item Details */}
                    <div className="grow">
                      <Link
                        href={`/product/${item.id}`}
                        className="font-bold hover:text-amber-700"
                      >
                        {item.name}
                      </Link>
                      <p className="text-stone-500 text-sm">{item.category}</p>
                      <p className="mt-2 text-amber-700 font-bold">
                        ${item.price}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-stone-400 hover:text-red-600 self-start p-2 transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="bg-stone-100 p-6 h-fit md:sticky md:top-24">
                <h3 className="text-xl font-bold mb-4">Summary</h3>

                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between mb-4 pb-4 border-b border-stone-300">
                  <span>Shipping</span>
                  <span className="font-bold">Free</span>
                </div>

                <div className="flex justify-between text-lg font-bold mb-6">
                  <span>Total</span>
                  <span className="text-amber-700">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  className="w-full bg-black text-white py-3 font-bold hover:bg-stone-800 flex items-center justify-center transition-colors"
                >
                  PROCEED TO CHECKOUT{" "}
                  <ChevronRight size={18} className="ml-2" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
