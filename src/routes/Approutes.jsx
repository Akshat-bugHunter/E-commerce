import { Routes, Route } from "react-router-dom";
import Products from "../pages/Products";
import Cart from "../pages/Cart";
import Inventory from "../pages/Inventory";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/products" element={<Products />} />

      <Route
        path="/cart"
        element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        }
      />

      <Route
        path="/inventory"
        element={
          <ProtectedRoute role="admin">
            <Inventory />
          </ProtectedRoute>
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/not-authorized" element={<h1>Not Authorized</h1>} />
    </Routes>
  );
};

export default AppRoutes;
