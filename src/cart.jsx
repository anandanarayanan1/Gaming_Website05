import React, { useState, useEffect } from "react";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // 🧠 Fetch or get cart data (response) from localStorage or API
  useEffect(() => {
    // Example: Simulate fetching from API/localStorage
    const response = JSON.parse(localStorage.getItem("cartData")) || [
      {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        quantity: 1,
        image: "https://via.placeholder.com/100",
      },
      {
        id: 2,
        name: "Smart Watch",
        price: 2999,
        quantity: 2,
        image: "https://via.placeholder.com/100",
      },
    ];
    setCartItems(response);
  }, []);

  // 🔁 Save back to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cartData", JSON.stringify(cartItems));
  }, [cartItems]);

  // ➕ Increase quantity
  const handleIncrease = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // ➖ Decrease quantity
  const handleDecrease = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // ❌ Remove item
  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // 💰 Calculate total
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🛍️ Cart Response Page</h1>

      {cartItems.length === 0 ? (
        <p style={styles.empty}>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} style={styles.card}>
              <img src={item.image} alt={item.name} style={styles.image} />
              <div style={styles.details}>
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <div style={styles.qty}>
                  <button onClick={() => handleDecrease(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrease(item.id)}>+</button>
                </div>
                <p>Total: ₹{item.price * item.quantity}</p>
                <button onClick={() => handleRemove(item.id)} style={styles.remove}>
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div style={styles.footer}>
            <h2>Grand Total: ₹{totalAmount}</h2>
            <button style={styles.checkout}>Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}

// 🎨 Basic styling
const styles = {
  container: { padding: "30px", maxWidth: "900px", margin: "auto" },
  title: { textAlign: "center", marginBottom: "20px" },
  card: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "15px",
  },
  image: { width: "100px", height: "100px", borderRadius: "8px", marginRight: "20px" },
  details: { flex: 1 },
  qty: { display: "flex", alignItems: "center", gap: "10px", marginTop: "5px" },
  remove: {
    backgroundColor: "#f44336",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  footer: {
    textAlign: "right",
    marginTop: "20px",
    borderTop: "1px solid #ddd",
    paddingTop: "15px",
  },
  checkout: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  empty: { textAlign: "center", color: "gray", marginTop: "50px" },
};
