import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import UserDetails from './pages/UserDetails';
import { UserProvider } from './context/UserContext';

export default function App(){
  return (
    <UserProvider>
      <Router>
        <header className="header">
          <Link to="/"><h2>User Dashboard</h2></Link>
        </header>
        <main className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/users/:id" element={<UserDetails />} />
          </Routes>
        </main>
      </Router>
    </UserProvider>
  );
}
