import Navbar from './components/Navbar';
import ProductInfo from './components/ProductInfo';
import Carousel from './components/Carousel';
import Footer from './components/Footer';
import './index.css';

function App() {
  
  return (
    <div className="bg-pink-50 text-gray-800 font-sans">
      <Navbar />
      <main className="px-4 md:px-16 py-8 space-y-12">
        <ProductInfo />
        <Carousel title="Similar to this" />
        <Carousel title="Top picks for you" />
      </main>
      <Footer />
    </div>
  );
}

export default App;