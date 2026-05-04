import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { useAuthStore } from './store/authStore';
import { Notification } from './components/Notification';

import { MainLayout } from './components/layout/MainLayout';
import { GuestRoute } from './routes/GuestRoute';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { EmployeeRoute } from './routes/EmployeeRoute';

import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { Home, ProductList, ProductDetail, Cart, Checkout, Payment, Dashboard } from './pages';

function App() {
  const { initSession } = useAuth();
  const isInitialized = useAuthStore((state) => state.isInitialized);

  useEffect(() => {
    initSession();
  }, []);

  if (!isInitialized) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--color-cream)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-gold)', letterSpacing: '4px', animation: 'sparkle 2s infinite' }}>CINEBOOK</h1>
        <p style={{ color: 'var(--color-gray-500)' }}>Đang tải hệ thống đặt vé...</p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment" element={<Payment />} />

          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
          </Route>

          <Route element={<EmployeeRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Route>
      </Routes>
      <Notification />
    </BrowserRouter>
  );
}

export default App;
