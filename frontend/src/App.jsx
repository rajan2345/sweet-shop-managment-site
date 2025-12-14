import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import { AuthProvider, useAuth } from "./auth.jsx";
import PrivateRoute from "./components/PrivateRoute";

function Nav() {
  const { user, logout } = useAuth();
  return (
    <nav className="nav">
      <Link to="/">Home</Link>
      {!user && <Link to="/login">Login</Link>}
      {!user && <Link to="/register">Register</Link>}
      {user && user.role === "ADMIN" && <Link to="/admin">Admin</Link>}
      {user && (
        <button className="link-btn" onClick={logout}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Nav />
      <div className="container">
        <Routes>
          <Route element={<PrivateRoute />}> 
            <Route path="/" element={<Dashboard />} />
          </Route>
          <Route element={<PrivateRoute adminOnly />}> 
            <Route path="/admin" element={<Admin />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
