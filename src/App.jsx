import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductCatalog from './components/ProductCatalog';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToBag = () => setCartCount((count) => count + 1);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main>
        <Hero />
        <CategorySection />
        <ProductCatalog onAddToBag={handleAddToBag} />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}