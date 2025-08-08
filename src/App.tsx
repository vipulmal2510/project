import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import PhoneList from './pages/PhoneList';
import PhoneDetail from './pages/PhoneDetail';
import Compare from './pages/Compare';
import Deals from './pages/Deals';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/phones" element={<PhoneList />} />
              <Route path="/phone/:id" element={<PhoneDetail />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;