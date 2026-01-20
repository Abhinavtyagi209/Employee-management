import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home'; 
import SignIn from './components/SignIn'; 
import SignUp from './components/SignUp'; 
import EmployeeManagement from './components/Employee'; 
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/signin" element={<SignIn />} /> 
        <Route path="/signup" element={<SignUp />} /> 
        <Route path = "/employee/dashboard" element = {<EmployeeManagement /> }/>
      </Routes>
    </Router>
  );
}

export default App;