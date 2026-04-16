import React, { useState } from "react";
import "./App.css";

// 👉 ИМПОРТ КАРТИНОК
import shoes from "./assets/shoes.jpg";
import tshirt from "./assets/tshirt.png";
import hoodie from "./assets/hoodie.webp";
import shorts from "./assets/shorts.jpg";
import sneakers from "./assets/sneakers.png";
import tee from "./assets/tee.webp";

const productsData = [
  { id: 1, name: "Air Max 95", price: 45990, image: shoes },
  { id: 2, name: "Dri-FIT T-Shirt", price: 11990, image: tshirt },
  { id: 3, name: "Jordan Hoodie", price: 24990, image: hoodie },
  { id: 4, name: "Training Shorts", price: 9990, image: shorts },
  { id: 5, name: "Air Max 270", price: 49990, image: sneakers },
  { id: 6, name: "Graphic Tee", price: 15990, image: tee },
];

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [cart, setCart] = useState([]);
  const [orderData, setOrderData] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
  });
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (index) =>
    setCart(cart.filter((_, i) => i !== index));

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleInputChange = (e) =>
    setOrderData({ ...orderData, [e.target.name]: e.target.value });

  const handleCheckout = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/send-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...orderData,
        cart,
        total,
      }),
    });

    setOrderConfirmed(true);
    setCart([]);
    setOrderData({ name: "", address: "", phone: "", email: "" });
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">URBAN</h1>
        <nav>
          <button onClick={() => setActiveTab("home")} className={activeTab==="home"?"active":""}>Home</button>
          <button onClick={() => setActiveTab("catalog")} className={activeTab==="catalog"?"active":""}>Catalog</button>
          <button onClick={() => setActiveTab("cart")} className={activeTab==="cart"?"active":""}>Cart</button>
          <button onClick={() => setActiveTab("about")} className={activeTab==="about"?"active":""}>About Us</button>
          <button onClick={() => setActiveTab("contact")} className={activeTab==="contact"?"active":""}>Contact</button>
        </nav>
      </header>

      <main className="main-content">
        {activeTab === "home" && (
          <section className="hero">
            <h2>Welcome to URBAN</h2>
            <p>Minimalist online clothing store combining style, comfort, and quality.</p>
            <button onClick={()=>setActiveTab("catalog")}>Explore Catalog ↓</button>
          </section>
        )}

        {activeTab === "catalog" && (
          <section className="catalog">
            {productsData.map(product => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name}/>
                <h3>{product.name}</h3>
                <p>{product.price.toLocaleString()} ₸</p>
                <button onClick={()=>addToCart(product)}>Add to Cart</button>
              </div>
            ))}
          </section>
        )}

        {activeTab === "cart" && (
          <section className="cart-section">
            <h2>Your Cart</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              cart.map((item,index)=>(
                <div key={index} className="cart-item">
                  <p>{item.name} - {item.price.toLocaleString()} ₸</p>
                  <button onClick={()=>removeFromCart(index)}>Remove</button>
                </div>
              ))
            )}

            {cart.length > 0 && (
              <>
                <h3>Total: {total.toLocaleString()} ₸</h3>

                <form onSubmit={handleCheckout} className="checkout-form">
                  <input type="text" name="name" placeholder="Full Name" value={orderData.name} onChange={handleInputChange} required/>
                  <input type="text" name="address" placeholder="Address" value={orderData.address} onChange={handleInputChange} required/>
                  <input type="tel" name="phone" placeholder="Phone" value={orderData.phone} onChange={handleInputChange} required/>
                  <input type="email" name="email" placeholder="Email" value={orderData.email} onChange={handleInputChange} required/>
                  <button type="submit">Place Order</button>
                </form>
              </>
            )}

            {orderConfirmed && (
              <p className="confirmation">✅ Your order has been placed!</p>
            )}
          </section>
        )}

        {activeTab === "about" && (
          <section className="about">
            <h2>About URBAN</h2>
            <p>
              URBAN is a contemporary online clothing brand created for people who value style, comfort, and freedom of expression.
              We combine minimalism and streetwear, creating pieces that easily fit into everyday life and highlight individuality.
              Our mission is to create high-quality, affordable clothing that inspires.
            </p>
          </section>
        )}

        {activeTab === "contact" && (
          <section className="contact">
            <h2>Contact Us</h2>

            <div className="social-icons">
              <a href="https://t.me" target="_blank" rel="noreferrer">
                <img src="https://cdn-icons-png.flaticon.com/512/2111/2111646.png" alt="Telegram"/>
              </a>

              <a href="https://discord.com" target="_blank" rel="noreferrer">
                <img src="https://cdn-icons-png.flaticon.com/512/2111/2111370.png" alt="Discord"/>
              </a>

              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram"/>
              </a>
            </div>

            <p>Email: info@urban.com</p>
            <p>Phone: +7 777 123 45 67</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;