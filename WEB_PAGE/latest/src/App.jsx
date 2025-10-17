import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import flower from "./flower.jpeg";

function App() {
  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        background: "#fff8f6",
        minHeight: "100vh",
      }}
    >
      <BrowserRouter>
        <header style={headerStyle}>
          <h1 style={headerTitleStyle}>
            🌸 Handcrafted Floral Garlands 🌸
          </h1>
          <nav style={navStyle}>
            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/products" style={linkStyle}>Products</Link>
            <Link to="/services" style={linkStyle}>Services</Link>
            <Link to="/contact" style={linkStyle}>Contact</Link>
            <Link to="/user" style={linkStyle}>User</Link>
            <Link to="/todo" style={linkStyle}>To-Do</Link>
          </nav>
        </header>

        <main style={{ textAlign: "center", color: "#333" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/user" element={<Users />} />
            <Route path="/todo" element={<TODOS />} />
          </Routes>
        </main>
      </BrowserRouter>

      <style>
        {`
          @media (max-width: 600px) {
            header h1 {
              font-size: 20px;
            }
            nav {
              flex-direction: column;
              gap: 5px;
            }
            input, button {
              width: 90% !important;
              margin: 5px 0;
            }
          }
        `}
      </style>
    </div>
  );
}

const headerStyle = {
  background: "linear-gradient(90deg, #c47b9e, #e5a3b6, #f3d1c1)",
  padding: "15px",
  borderRadius: "20px",
  margin: "20px",
  color: "white",
  textAlign: "center",
  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
};

const headerTitleStyle = {
  marginBottom: "10px",
  fontFamily: "Georgia, serif",
  fontSize: "2rem",
};

const navStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "10px",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "600",
  transition: "color 0.3s",
};

const sectionStyle = {
  textAlign: "center",
  marginTop: "40px",
  padding: "20px",
  width: "90%",
  maxWidth: "1000px",
  marginLeft: "auto",
  marginRight: "auto",
};

const headingStyle = { color: "#b35379", fontFamily: "Georgia, serif" };
const paragraphStyle = {
  maxWidth: "700px",
  margin: "0 auto",
  fontSize: "18px",
  lineHeight: "1.6",
};

const listStyle = {listStyleType: "none",padding: 0,fontSize: "18px",color: "#444",
};

const imageStyle = {width: "100%",maxWidth: "450px",borderRadius: "20px",marginTop: "20px",boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
};

const inputStyle = {padding: "10px",borderRadius: "10px",border: "1px solid #ccc",margin: "10px 0",width: "80%",maxWidth: "300px",
};
const buttonStyle = {background: "#ffb6c1",color: "white",border: "none",borderRadius: "15px",padding: "10px 20px",cursor:"pointer",fontWeight: "bold",marginTop: "10px",
};

const cardStyle = { marginTop: "30px",background: "#fce4ec",padding: "25px",width: "90%",maxWidth: "400px",marginLeft: "auto" ,marginRight: "auto",borderRadius: "20px",boxShadow: "0 4px 10px rgba(0,0,0,0.1)",textAlign: "left",
};

// Pages
function Home() {
  return (
    <div style={sectionStyle}>
      <p style={paragraphStyle}>
        Welcome to <strong>Flower World</strong> — your one-stop destination
        for fresh, vibrant, and beautifully arranged flowers. Whether you’re
        looking to surprise a loved one, decorate your home, or plan an event,
        we bring nature’s beauty right to your doorstep.
      </p>
      <marquee style={{ color: "#d86d8a", margin: "20px 0" }}>
        🌸 Fresh Flowers, Happy Faces! Brighten Your Day with Nature’s Beauty 🌸
      </marquee>
      <img src={flower} alt="flowers" style={{ width: "100%", maxWidth: "500px", borderRadius: "20px" }} />
    </div>
  );
}

function Products() {
  return (
    <div style={sectionStyle}>
      <h2 style={headingStyle}>🌼 Our Floral Products 🌼</h2>
      <ul style={listStyle}>
        <li>Seasonal Bouquets</li>
        <li>Exotic Flowers</li>
        <li>Potted Plants</li>
        <li>Flower Hampers</li>
        <li>Wedding & Event Flowers</li>
        <li>DIY Flower Kits</li>
      </ul>
      <img src={flower} alt="products" style={imageStyle} />
    </div>
  );
}

function Services() {
  return (
    <div style={sectionStyle}>
      <h2 style={headingStyle}>💐 Our Services 💐</h2>
      <ul style={listStyle}>
        <li>Fresh Flower Delivery</li>
        <li>Custom Floral Arrangements</li>
        <li>Event Decoration</li>
        <li>Flower Subscription Plans</li>
        <li>Gift Bouquets & Hampers</li>
        <li>Corporate Floral Services</li>
      </ul>
      <img src={flower} alt="services" style={imageStyle} />
    </div>
  );
}

function Contact() {
  return (
    <div style={sectionStyle}>
      <h2 style={headingStyle}>📞 Contact Us 📞</h2>
      <ul style={listStyle}>
        <li>123 Blossom Street, Flower City, FL 12345</li>
        <li>Email: contact@flowerworld.com</li>
        <li>Phone: +1 (234) 567-8901</li>
        <li>Working Hours: Mon-Sat 9:00 AM - 6:00 PM</li>
        <li>Follow Us: 🌷 Facebook | 🌺 Instagram | 🌹 Twitter</li>
      </ul>
      <img src={flower} alt="contact" style={imageStyle} />
    </div>
  );
}

function Users() {
  const [userData, setUserData] = useState({});
  const [userId, setUserId] = useState("");
  const [submittedId, setSubmittedId] = useState("");

  useEffect(() => {
    async function fetchUserBasedOnId() {
      if (!submittedId) return;
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${submittedId}`);
        if (!response.ok) throw new Error("User not found");
        const data = await response.json();
        setUserData(data);
      } catch (error) {
        setUserData({});
        console.error(error);
      }
    }
    fetchUserBasedOnId();
  }, [submittedId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedId(userId);
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <h2 style={{ color: "deeppink", marginBottom: "20px" }}>Fetch User Details</h2>
      <form onSubmit={handleSubmit} style={{ textAlign: "center" }}>
        <input
          type="number"
          placeholder="Enter User ID (1–10)"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>Fetch</button>
      </form>
      {userData && userData.name && (
        <div style={cardStyle}>
          <h3 style={{ color: "deeppink", textAlign: "center" }}>User Details</h3>
          <p><strong>ID:</strong> {userData.id}</p>
          <p><strong>Name:</strong> {userData.name}</p>
          <p><strong>Username:</strong> {userData.username}</p>
          <p><strong>Email:</strong> {userData.email}</p>
        </div>
      )}
    </div>
  );
}

function TODOS() {
  const [name, setName] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (name.trim() === "") return;
    setTasks([...tasks, name]);
    setName("");
  };

  return (
    <div style={sectionStyle}>
      <h2 style={headingStyle}>📝 To-Do List</h2>
      <input
        type="text"
        placeholder="Enter your task"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
      />
      <button onClick={addTask} style={buttonStyle}>Add Task</button>
      <ul style={listStyle}>
        {tasks.map((task, i) => (
          <li key={i} style={{ fontWeight: "500", color: "#444" }}>🌷 {task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
