import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import AdminMenu from './AdminMenu';
import AdminOrders from './AdminOrders';
import AdminReport from './AdminReport';
import ProtectedRoute from './ProtectedRoute';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminMenu />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pesanan"
          element={
            <ProtectedRoute>
              <AdminOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/laporan"
          element={
            <ProtectedRoute>
              <AdminReport />
            </ProtectedRoute>
          }
        />
      </Routes>
    </HashRouter>
  );
}
