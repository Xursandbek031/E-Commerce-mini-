import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
// components
import Footer from './components/Footer'
import Navbar from './components/Navbar'
// pages
import Home from './pages/Home'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'

function App() {

  return (
    <CartProvider>
      <BrowserRouter>
        <div className='flex flex-col h-screen'>
          <Navbar />
          <main className='flex-grow'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/product/:id" element={<ProductDetail />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
