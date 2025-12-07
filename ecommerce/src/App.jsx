import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Newsletter from './pages/Newsletter';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Home />
        <Products />
        <About />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default App;