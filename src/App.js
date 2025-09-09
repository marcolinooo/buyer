import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Home from './pages/home';
import BuyerHome from './pages/BuyerHome';
import CartPage from './pages/CartPage';
import SellerDashboard from './pages/SellerDashboard';
import SellerAds from './pages/SellerAds';
import Favorites from './pages/Favorites';


/**
 * 
    <nav>
         <Link to="/login">Login</Link> | 
        <Link to="/register">Register</Link> | 
        <Link to="/buyer/home">BuyerHome</Link>
        <Link to="/Cart">Cart</Link>

      </nav>
 */

function App() {
  const cartItems = [];
  return (
    <Router>
   
      <Routes>
  <Route path="/" element={<Home />} />
  


  {/* Login */}
  
  <Route path="/login/vendor" element={<Login role="vendor" />} />
  <Route path="/login/buyer" element={<Login role="buyer" />} />

  {/* Registrazione */}
  <Route path="/register/vendor" element={<Register role="vendor" />} />
  <Route path="/register/buyer" element={<Register role="buyer" />} />

  {/* Dashboard */}
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/buyer/home" element={<BuyerHome />} />
  <Route path="/cart" element={<CartPage cartItems={cartItems} />} />
        <Route path="/seller/dashboard" element={<SellerDashboard />} />
        <Route path="/seller/ads" element={<SellerAds />} />
  
  {/* ... altre rotte */}
  <Route path="/favorites" element={<Favorites />} />



</Routes>
    </Router>
  );
}

export default App;
