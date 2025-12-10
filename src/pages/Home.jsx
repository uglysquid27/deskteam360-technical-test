import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/home/Hero';
import Carousel from '../components/home/Carousel'; 
import Launch from '../components/home/LaunchCampaign'; 

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section id="services">
        <Hero />
      </section>

      <section id="pricing">
        <Carousel />
      </section>

      <section id="quickstart">
        <Launch />
      </section>

      <section id="support">
        <Footer />
      </section>
    </div>
  );
};

export default Home;
