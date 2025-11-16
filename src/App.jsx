import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import ImageGrid from './components/ImageGrid/ImageGrid';
import ProductSection from './components/ProductSection/ProductSection';
import Essentials from './components/Essentials/Essentials';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <ImageGrid />
      <ProductSection />
      <Essentials />
      <Footer />
    </div>
  );
}

export default App;
