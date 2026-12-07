// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, ArrowRight } from 'lucide-react';

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, role, switchRole } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-6 text-center animate-fade-in">
          <div className="h-14 w-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-100">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Role Restriction</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            You are currently signed in as <span className="font-bold text-slate-800 capitalize">"{role}"</span>. This section requires <span className="font-bold text-teal-600 capitalize">"{allowedRoles.join(' or ')}"</span> access.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={() => switchRole(allowedRoles[0])}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors shadow-sm"
            >
              <span>Switch to {allowedRoles[0].toUpperCase()} Mode</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => window.history.back()}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
