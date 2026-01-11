// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Directory from './pages/Directory';
import Opportunities from './pages/Opportunities';
import SubmitStartup from './pages/SubmitStartup';
import Team from './pages/Team';
import LaunchEvent from './pages/LaunchEvent';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/submit" element={<SubmitStartup />} />
            <Route path="/team" element={<Team />} />
            <Route path="/launch-event" element={<LaunchEvent />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
