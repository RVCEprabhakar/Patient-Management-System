import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import AdminLogin from './components/AdminLogin';
import Dashboard from './components/Dashboard';
import PatientForm from './components/PatientForm';
import PatientDetails from './components/PatientDetails';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AdminLogin />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/add-patient" element={<PatientForm />} />

                <Route path="/patient/:id" element={<PatientDetails />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;