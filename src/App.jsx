import React, { useState, useEffect } from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Stay from './components/Stay';
import Dine from './components/Dine';
import Gather from './components/Gather';
import Guestbook from './components/Guestbook';
import Reach from './components/Reach';
import Footer from './components/Footer';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [btnText, setBtnText] = useState('Send Request');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    reveals.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setBtnText('Request Sent ✓');
    setTimeout(() => {
      setBtnText('Send Request');
      e.target.reset();
    }, 2200);
  };

  return (
    <>
      <Header 
        scrolled={scrolled} 
        menuOpen={menuOpen} 
        toggleMenu={toggleMenu} 
        closeMenu={closeMenu} 
      />

      <Hero />

      {/* trail wrapper */}
      <div style={{ position: 'relative' }}>
        <About />
        <Stay />
        <Dine />
        <Gather />
        <Guestbook />
        <Reach handleFormSubmit={handleFormSubmit} btnText={btnText} />
      </div>

      <Footer />
    </>
  );
}
