// src/pages/auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Building2,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_STUDENTS } from '../../data/students';

export default function Login() {
  const { loginWithCredentials, loginAsStudent, loginAsRole } = useAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('12400002');
  const [password, setPassword] = useState('student123');
  const [error, setError] = useState('');

  const handleFormLogin = (e) => {
    e.preventDefault();
    setError('');

    const res = loginWithCredentials(identifier, password);
    if (res.success) {
      if (res.isFirstTime) {
        navigate('/student/compatibility-test');
      } else if (res.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (res.user.role === 'warden') {
        navigate('/warden/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } else {
      setError('Invalid credentials entered.');
    }
  };

  const handleQuickStudentLogin = (regNo) => {
    const res = loginAsStudent(regNo);
    if (res.isFirstTime) {
      navigate('/student/compatibility-test');
    } else {
      navigate('/student/dashboard');
    }
  };

  const handleQuickStaffLogin = (role) => {
    loginAsRole(role);
    if (role === 'admin') navigate('/admin/dashboard');
    else navigate('/warden/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-2">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-teal-600 to-cyan-500 text-white shadow-md">
            <Building2 className="h-6 w-6" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-black">
            HostelMatrix
          </span>
        </Link>
        <h2 className="text-xl font-bold tracking-tight text-slate-800">
          Sign In to Lovely Professional University Portal
        </h2>
        <p className="text-xs text-slate-500">
          Enter your Registration Number for Students, or staff ID for Wardens & Administrators.
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-lg">
        <div className="bg-white py-8 px-6 shadow-xl rounded-3xl border border-slate-200/80 sm:px-10 space-y-6">
          {/* Main Credentials Form */}
          <form onSubmit={handleFormLogin} className="space-y-4">
            {error && (
              <div className="rounded-xl bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Registration Number / Email
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. 12400002 or email"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-bold text-white hover:bg-teal-700 transition-colors shadow-sm"
            >
              <span>Sign In to Portal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* 1-Click Demo Accounts Selector */}
          <div className="border-t border-slate-100 pt-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                1-Click Demo Logins
              </span>
              <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">
                8 Demo Students
              </span>
            </div>

            {/* Students Grid */}
            <div className="grid grid-cols-2 gap-2 text-left">
              {DEMO_STUDENTS.map((std) => (
                <button
                  key={std.regNo}
                  type="button"
                  onClick={() => handleQuickStudentLogin(std.regNo)}
                  className={`p-2.5 rounded-xl border text-left transition-all hover:border-teal-400 hover:bg-teal-50/40 ${!std.testCompleted
                    ? 'border-purple-200 bg-purple-50/30'
                    : 'border-slate-200 bg-white'
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 truncate">{std.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{std.regNo}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-0.5">
                    <span>{std.gender}</span>
                    {!std.testCompleted ? (
                      <span className="text-purple-700 font-bold">First-Time Test</span>
                    ) : (
                      <span className="text-emerald-600 font-semibold">Test Done</span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Staff Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleQuickStaffLogin('warden')}
                className="flex items-center gap-2 p-2.5 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-50 text-left transition-colors"
              >
                <UserCheck className="h-4 w-4 text-blue-600 shrink-0" />
                <div className="truncate">
                  <div className="text-xs font-bold text-blue-900">Dr. Rajesh Kumar</div>
                  <div className="text-[10px] text-blue-700">Warden Portal</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickStaffLogin('admin')}
                className="flex items-center gap-2 p-2.5 rounded-xl border border-purple-200 bg-purple-50/50 hover:bg-purple-50 text-left transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-purple-600 shrink-0" />
                <div className="truncate">
                  <div className="text-xs font-bold text-purple-900">Prof. K. Venkatesh</div>
                  <div className="text-[10px] text-purple-700">Administrator</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link
            to="/"
            className="text-xs font-semibold text-slate-500 hover:text-teal-600"
          >
            ← Back to Public Landing Page
          </Link>
        </div>
      </div>
    </div>
  );
}
