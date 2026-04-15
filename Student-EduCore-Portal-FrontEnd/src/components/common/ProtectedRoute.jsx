import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, userType }) => {
  const storedUserType = localStorage.getItem('userType');
  const user = localStorage.getItem('user');

  if (!user || !storedUserType) {
    return <Navigate to="/login" replace />;
  }

  if (storedUserType !== userType) {
    return <Navigate to={`/${storedUserType}/dashboard`} replace />;
  }

  return children;
};

export default ProtectedRoute;