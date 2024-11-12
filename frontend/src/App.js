// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './components/Signup';
import Overview from './components/Overview';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DonorDashboard from './components/DonorDashboard';
import HomeDashboard from './components/HomeDashboard';
import DeliveryDashboard from './components/DeliveryDashboard';
import AdminDashboard from './components/AdminDashboard';
import { AuthProvider } from './context/AuthContext';  // Correctly import AuthProvider
const App = () => (
  <AuthProvider>  {/* Ensure AuthProvider is wrapping the whole app */}
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/signin" element={<Signup />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/userDashboard" element={<DonorDashboard />} />
            <Route path="/homeDashboard" element={<HomeDashboard />} />
            <Route path="/deliveryDashboard" element={<DeliveryDashboard />} />
            <Route path="/adminDashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  </AuthProvider>  
);

export default App;
