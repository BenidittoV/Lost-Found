import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ReportFormPage from './pages/ReportFormPage';
import SearchReportPage from './pages/SearchReportPage';
import LostItemsPage from './pages/LostItemsPage';
import { ReportProvider } from './context/ReportContext';

function App() {
  return (
    <ReportProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/report" element={<ReportFormPage />} />
              <Route path="/search" element={<SearchReportPage />} />
              <Route path="/lost-items" element={<LostItemsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ReportProvider>
  );
}

export default App;