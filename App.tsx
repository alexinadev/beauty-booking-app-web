import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { SalonList } from './pages/SalonList';
import { SalonDetail } from './pages/SalonDetail';
import { BookingFlow } from './pages/BookingFlow';
import { MyBookings } from './pages/MyBookings';
import { Auth } from './pages/Auth';

const App = () => {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/salons" element={<SalonList />} />
          <Route path="/salons/:slug" element={<SalonDetail />} />
          <Route path="/booking" element={<BookingFlow />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
