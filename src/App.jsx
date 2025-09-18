import './App.css';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';

import Expensetrack from './assets/arun/Expensetrack';
import Home from './assets/arun/Home';
import About from './assets/arun/About';
import Contact from '../src/assets/arun/contact';

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <>
      <nav className="nav-bar">
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </nav>

      <div className="page-container">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route
              path="/home"
              element={
                <PageWrapper key={location.pathname} className="home-background">
                  <Expensetrack />
                </PageWrapper>
              }
            />
            <Route
              path="/about"
              element={
                <PageWrapper key={location.pathname} className="about-background">
                  <About />
                </PageWrapper>
              }
            />
            <Route
              path="/contact"
              element={
                <PageWrapper key={location.pathname} className="contact-background">
                  <Contact />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
    </>
  );
}



function PageWrapper({ children, className }) {
  return (
    <>
      <div className={className}></div>
      <Motion.div
        className="page-wrapper"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </Motion.div>
    </>
  );
}



export default App;
