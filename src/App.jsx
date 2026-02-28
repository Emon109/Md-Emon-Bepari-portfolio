import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';


import './styles/home.css';

function App() {
  return (
    <Router>
      <header className="navbar">
        <div className="logo">Md Emon Bepari</div>
        <nav>
          
          <div className="sidebar">
            <ul>
              <li>
                <Link to="/" className="menu-item">
                  <span>HOME</span><i className="fa-solid fa-house"></i>
                </Link>
              </li>
              <li>
                <Link to="/about" className="menu-item">
                  <span>ABOUT</span><i className="fa-solid fa-user"></i>
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="menu-item">
                  <span>PORTFOLIO</span><i className="fa-solid fa-briefcase"></i>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="menu-item">
                  <span>CONTACT</span><i className="fa-solid fa-comment-dots"></i>
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </header>

      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;