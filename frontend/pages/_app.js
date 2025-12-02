import "./globals.css";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
import { useState } from "react";
// Copy the INITIAL_PRODUCTS array from the provided code here
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Oxford Classic",
    price: 180,
    category: "Formal",
    image:
      "[https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&q=80&w=800](https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&q=80&w=800)",
    description: "Timeless handcrafted leather oxfords in deep brown.",
  },
];
function MyApp({ Component, pageProps }) {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  return (
    <>
      {/* <Navbar cartCount={cart.length} /> */}
      {/* We pass these props to every page so they stay in sync.
          In the individual page files, receive them as props: ({ products, setProducts, cart, setCart }) 
      */}
      <Component
        {...pageProps}
        cart={cart}
        setCart={setCart}
        products={products}
        setProducts={setProducts}
        isAdminLoggedIn={isAdminLoggedIn}
        setIsAdminLoggedIn={setIsAdminLoggedIn}
      />
      {/* <Footer /> */}
    </>
  );
}
export default MyApp;
