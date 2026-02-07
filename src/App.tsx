import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

// Layout
import MainLayout from '@/layouts/MainLayout';

// Pages
import Home from '@/pages/Home';
import AllProducts from '@/pages/AllProducts';
import ProductDetail from '@/pages/ProductDetail';
import Workshop from '@/pages/Workshop';
import WorkshopDetail from '@/pages/WorkshopDetail';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Order from '@/pages/Order';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/bo-suu-tap" element={<AllProducts />} />
          <Route path="/bo-suu-tap/:slug" element={<ProductDetail />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/workshop/:slug" element={<WorkshopDetail />} />
          <Route path="/ve-chung-toi" element={<About />} />
          <Route path="/lien-he" element={<Contact />} />
          <Route path="/dat-hang" element={<Order />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
