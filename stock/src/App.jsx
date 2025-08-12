import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";
import Dashboard from "./Dashboard";
import Network from "./pages/Network";
import Profile from "./pages/Profile";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("demo@kt.com");
  const [password, setPassword] = useState("demo123");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "demo@kt.com" && password === "demo123") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid credentials. Use demo@kt.com / demo123");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <ThemeProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route 
              path="/" 
              element={
                isLoggedIn ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <div className="bg-login">
                    <div className="glass-card p-4 shadow-lg">
                      <h2 className="text-center mb-2 text-white">Sign In</h2>
                      <p className="text-light text-center mb-3">
                        Welcome back! Log in with your credentials.
                      </p>

                      <div className="alert alert-info p-2 text-center">
                        Use <b>demo@kt.com</b> username and <b>demo123</b> password for demo access.
                      </div>

                      <button className="btn btn-light w-100 mb-3 d-flex align-items-center justify-content-center">
                        <img
                          src="https://www.svgrepo.com/show/355037/google.svg"
                          alt="Google"
                          width="20"
                          height="20"
                          className="me-2"
                        />
                        Sign in with Google
                      </button>

                      <div className="d-flex align-items-center my-3">
                        <hr className="flex-grow-1 text-white" />
                        <span className="mx-2 text-light small">OR</span>
                        <hr className="flex-grow-1 text-white" />
                      </div>

                      <form onSubmit={handleLogin}>
                        <div className="mb-3">
                          <label className="form-label text-white">Email</label>
                          <input
                            type="email"
                            className="form-control input-glass"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>

                        <div className="mb-3">
                          <label className="form-label text-white">Password</label>
                          <input
                            type="password"
                            className="form-control input-glass"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                          />
                        </div>

                        <div className="d-flex justify-content-between mb-3">
                          <div className="form-check">
                            <input type="checkbox" className="form-check-input" defaultChecked />
                            <label className="form-check-label text-white">Remember me</label>
                          </div>
                          <a href="#" className="text-light text-decoration-none">Forgot Password?</a>
                        </div>

                        <button type="submit" className="btn btn-primary w-100">
                          Sign In
                        </button>
                      </form>
                    </div>
                  </div>
                )
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                isLoggedIn ? (
                  <Dashboard onLogout={handleLogout} />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
            <Route 
              path="/network" 
              element={
                isLoggedIn ? (
                  <Network />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
            <Route 
              path="/network/*" 
              element={
                isLoggedIn ? (
                  <Network />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
            <Route
              path="/profile/*"
              element={
                isLoggedIn ? (
                  <Profile onLogout={handleLogout} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}