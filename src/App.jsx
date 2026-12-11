import React, { useState, useEffect } from 'react';

import IntroLoader from './components/IntroLoader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Stay from './components/Stay';
import Pool from './components/Pool';
import Gather from './components/Gather';
import Guestbook from './components/Guestbook';
import Location from './components/Location';
import Reach from './components/Reach';
import Footer from './components/Footer';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [btnText, setBtnText] = useState('Send Request');
  const [purpose, setPurpose] = useState('Room stay');
  const [notes, setNotes] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('in');
      });
    }, { threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const handleSelectBooking = (selectedPurpose, prefilledNote, roomName = '') => {
    setPurpose(selectedPurpose);
    setSelectedRoom(roomName);
    setNotes(prefilledNote);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setBtnText('Request Sent ✓');
    setTimeout(() => {
      setBtnText('Send Request');
      setPurpose('Room stay');
      setSelectedRoom('');
      setNotes('');
      e.target.reset();
    }, 2200);
  };

  return (
    <>
      <IntroLoader />

      <Header
        scrolled={scrolled}
        menuOpen={menuOpen}
        toggleMenu={toggleMenu}
        closeMenu={closeMenu}
      />

      <Hero />

      <main style={{ position: 'relative' }}>
        <About />
        <Stay onSelectBooking={handleSelectBooking} />
        <Pool onSelectBooking={handleSelectBooking} />
        <Gather />
        <Guestbook />
        <Location />
        <Reach
          handleFormSubmit={handleFormSubmit}
          btnText={btnText}
          purpose={purpose}
          setPurpose={setPurpose}
          notes={notes}
          setNotes={setNotes}
          selectedRoom={selectedRoom}
        />
      </main>

      <Footer />
    </>
  );
}
