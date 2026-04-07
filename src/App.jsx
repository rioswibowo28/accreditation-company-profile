import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Services from './pages/Services';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Careers from './pages/Careers';
import CareerDetail from './pages/CareerDetail';
import TestAPI from './components/TestAPI';
import Header from './components/Header';
import Footer from './components/Footer';
import { CompanyProvider } from './contexts/CompanyContext';
import './styles/App.css';
import './force-alignment.css'; // Force alignment fix

function App() {
  return (
    <CompanyProvider>
      <Router>
        <div className="App">
          <Header />          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/:slug" element={<ArticleDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/:slug" element={<CareerDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/test-api" element={<TestAPI />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </CompanyProvider>
  );
}

export default App;