import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header, Footer } from './components/Shared';
import Home from './pages/Home';
import Login from './pages/Login';
import Voting from './pages/Voting';
import Profile from './pages/Profile';
import Results from './pages/Results';
import AdminCategories from './pages/AdminCategories';
import ScoreDashboard from './pages/ScoreDashboard';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isAuth = location.pathname === '/login';

  if (isAdmin || isAuth) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex flex-col min-h-screen w-full bg-[#191022]">
      <Header />
      <div className="flex-1 flex flex-col">
        {children}
      </div>
      <Footer />
    </div>
  );
};

import { CategoryProvider } from './context/CategoryContext';
import { AuthProvider } from './context/AuthContext';

import Register from './pages/Register';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CategoryProvider>
        <Router>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/vote/:categoryId" element={<Voting />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/results" element={<Results />} />
              <Route path="/dashboard" element={<ScoreDashboard />} />
              <Route path="/admin" element={<AdminCategories />} />
            </Routes>
          </MainLayout>
        </Router>
      </CategoryProvider>
    </AuthProvider>
  );
};

export default App;