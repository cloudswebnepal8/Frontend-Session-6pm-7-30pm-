import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Service from './pages/Service'
import { useState } from 'react'
import Scroller from './components/Scroller'
import Footer from './components/Footer'

function App() {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };
  
  return (
    <>
      <Navbar />
      <Scroller />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Service addToCart={addToCart} />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer />

    </>

  )
}

export default App