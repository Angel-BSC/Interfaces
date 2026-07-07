import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

import { useAuthStore } from './stores';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import StudentDashboard from './pages/student/Dashboard';
import StudentApplications from './pages/student/Applications';
import StudentProfile from './pages/student/Profile';
import StudentDocuments from './pages/student/Documents';
import StudentPayments from './pages/student/Payments';
import AdminDashboard from './pages/admin/Dashboard';
import AdminApprovals from './pages/admin/Approvals';
import AdminConvocatorias from './pages/admin/Convocatorias';
import AdminRequisitos from './pages/admin/Requisitos';
import AdminReports from './pages/admin/Reports';
import AdminDocuments from './pages/admin/Documents';
import AdminDisbursements from './pages/admin/Disbursements';

function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <Router>
      <ToastContainer position="bottom-right" autoClose={3000} />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Student Routes */}
        <Route path="/student/*" element={<ProtectedRoute requiredRole="student" />}>
          <Route index element={<StudentDashboard />} />
          <Route path="applications" element={<StudentApplications />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="documents" element={<StudentDocuments />} />
          <Route path="payments" element={<StudentPayments />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/*" element={<ProtectedRoute requiredRole="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="approvals" element={<AdminApprovals />} />
          <Route path="documents" element={<AdminDocuments />} />
          <Route path="disbursements" element={<AdminDisbursements />} />
          <Route path="convocatorias" element={<AdminConvocatorias />} />
          <Route path="requisitos" element={<AdminRequisitos />} />
          <Route path="reports" element={<AdminReports />} />
        </Route>

        <Route path="/" element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/student'} /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
