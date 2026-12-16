
import './App.css';
import { Route, Routes, Navigate } from 'react-router';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminProtectedRoute from './components/auth/AdminProtectedRoute';

import AdminPage from './pages/dashboard/AdminPage';


function App() {
  return (
    <Routes>
      <Route path='/login' element={<LoginPage />} />
      <Route path='/register' element={<RegisterPage />} />

      {/* Protected routes will be added later */}
      <Route path='/dashboard' element= {<ProtectedRoute> <DashboardPage/></ProtectedRoute>}/>
      <Route path='/admin' element= {<AdminProtectedRoute>
         <AdminPage/>
        </AdminProtectedRoute>}/>

      <Route path='/' element={<Navigate to='/login' />} />
    </Routes>
  );
}

export default App;
