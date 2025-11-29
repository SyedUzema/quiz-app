import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthForm from './components/auth/AuthForm';
import QuizList from './components/quiz/QuizList';
import QuizPlayer from './components/quiz/QuizPlayer';
import Results from './components/quiz/Results';
import AdminQuizEditor from './components/admin/AdminQuizEditor';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/auth" />;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }
  
  return user && user.isAdmin ? children : <Navigate to="/" />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthForm />} />
          <Route path="/" element={<PrivateRoute><QuizList /></PrivateRoute>} />
          <Route path="/quiz/:id" element={<PrivateRoute><QuizPlayer /></PrivateRoute>} />
          <Route path="/quiz/:id/results" element={<PrivateRoute><Results /></PrivateRoute>} />
          <Route path="/admin/quiz/create" element={<AdminRoute><AdminQuizEditor /></AdminRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;