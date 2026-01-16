import React, { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Events from "./pages/Events";
import Gallery from "./pages/Gallery";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    // The REACT_APP_BACKEND_URL is defined in the .env file
    const backendUrl = process.env.REACT_APP_BACKEND_URL;
    
    // Fetch data from the backend's root API endpoint
    fetch(`${backendUrl}/api/`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        // Set the message from the backend
        setMessage(data.message);
      })
      .catch((error) => {
        console.error("Error fetching data from backend:", error);
        setMessage("Could not connect to backend. Is it running?");
      });
  }, []); // The empty dependency array ensures this effect runs only once

  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        
        {/* Display the message from the backend */}
        <div style={{ padding: '10px', textAlign: 'center', backgroundColor: '#f0f0f0' }}>
          <h2>Message from Backend: "{message}"</h2>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;