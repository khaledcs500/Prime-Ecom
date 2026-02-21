import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Categories from '@/pages/Categories';
import ProductListing from '@/pages/ProductListing';
import Offers from '@/pages/Offers';
import Cart from '@/pages/Cart';
import Wishlist from '@/pages/Wishlist';
import SearchResults from '@/pages/SearchResults';
import Login from '@/pages/Login';
import Register from '@/pages/Register';

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <AuthProvider>
        <ToastProvider>
          <Router>
            <div className="min-h-screen bg-slate-900 flex flex-col">
              <Navbar />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/categories/products/:category" element={<ProductListing />} />
                  <Route path="/offers" element={<Offers />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/search" element={<SearchResults />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                </Routes>
              </div>
              <Footer />
            </div>
          </Router>
        </ToastProvider>
        </AuthProvider>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
