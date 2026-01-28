
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ListingPage from './pages/ListingPage';
import DetailsPage from './pages/DetailsPage';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<ListingPage />} />
          <Route path="/product/:id" element={<DetailsPage />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
