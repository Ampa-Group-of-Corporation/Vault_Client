import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';

import UploadComponent from './components/UploadComponent';
import FileUpload from './components/FileUpload';


function App() {
  return (
    <Router>
      <Routes>
       
        <Route path="/" element={<FileUpload />} />
        <Route path="/upload" element={<UploadComponent />} />
        
      </Routes>
    </Router>
  );
}

export default App;
