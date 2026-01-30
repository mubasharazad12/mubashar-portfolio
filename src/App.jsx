import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProjectArchive from './components/ProjectArchive';

function App() {
  return (
    <Router basename="/mubashar-portfolio">
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/archive" element={<ProjectArchive />} />
      </Routes>
    </Router>
  );
}

export default App;
