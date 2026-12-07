// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_STUDENTS } from '../data/students';
import { MOCK_USERS } from '../data/mockData';

const AuthContext = createContext(null);

const STORAGE_KEY = 'hostelmatrix_auth_user';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.room === 'A-204') parsed.room = 'B-811';
        if (parsed.year) parsed.year = parsed.year.replace(/\s*\(.*\)/, '');
        if (parsed.hostel?.includes('Mandakini') || parsed.hostelName?.includes('Mandakini')) {
          parsed.hostel = 'BS13';
          parsed.hostelName = 'Hostel BS13';
        }
        if (parsed.regNo && String(parsed.regNo).length === 6 && String(parsed.regNo).startsWith('12400')) {
          parsed.regNo = String(parsed.regNo).replace('12400', '1240000');
        }
        if (parsed.id && String(parsed.id).startsWith('std-12400') && String(parsed.id).length === 10) {
          parsed.id = String(parsed.id).replace('std-12400', 'std-1240000');
        }
        if (parsed.rollNo && String(parsed.rollNo).length === 6 && String(parsed.rollNo).startsWith('12400')) {
          parsed.rollNo = String(parsed.rollNo).replace('12400', '1240000');
        }
        if (parsed.regNo === '12400002' || parsed.name === 'Rohan Verma') {
          parsed.name = 'L Jithesh';
          parsed.avatar = '/l-jithesh.jpg';
          parsed.email = 'jithesh.l@university.edu';
        }
        return parsed;
      }
      // Default to L Jithesh (12400002) for immediate exploration
      const defaultStudent = DEMO_STUDENTS[1]; // L Jithesh
      return {
        ...defaultStudent,
        hostel: 'BS13',
        hostelName: 'Hostel BS13',
        room: 'B-811',
        block: 'Block B',
        floor: 8,
        role: 'student'
      };
    } catch (e) {
      return {
        ...DEMO_STUDENTS[1],
        role: 'student'
      };
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      console.error('Failed to sync auth to localStorage', e);
    }
  }, [currentUser]);

  // Login with registration number or email
  const loginWithCredentials = (identifier, password, roleHint) => {
    const cleanId = String(identifier || '').trim().toLowerCase();

    // 1. Check Warden credentials
    if (
      cleanId === 'warden' ||
      cleanId === 'warden123' ||
      cleanId.includes('warden') ||
      roleHint === 'warden'
    ) {
      setCurrentUser(MOCK_USERS.warden);
      return { success: true, user: MOCK_USERS.warden, isFirstTime: false };
    }

    // 2. Check Admin credentials
    if (
      cleanId === 'admin' ||
      cleanId === 'admin123' ||
      cleanId.includes('admin') ||
      roleHint === 'admin'
    ) {
      setCurrentUser(MOCK_USERS.admin);
      return { success: true, user: MOCK_USERS.admin, isFirstTime: false };
    }

    // 3. Match against the 8 demo students by regNo or email
    const studentMatch = DEMO_STUDENTS.find(
      (s) =>
        s.regNo === cleanId ||
        s.email.toLowerCase() === cleanId ||
        s.name.toLowerCase().includes(cleanId)
    );

    if (studentMatch) {
      const userObj = {
        ...studentMatch,
        role: 'student'
      };
      setCurrentUser(userObj);
      return {
        success: true,
        user: userObj,
        isFirstTime: !studentMatch.testCompleted
      };
    }

    // 4. Default fallback: Rohan Verma
    const fallback = {
      ...DEMO_STUDENTS[1],
      role: 'student'
    };
    setCurrentUser(fallback);
    return { success: true, user: fallback, isFirstTime: false };
  };

  const loginAsStudent = (regNo) => {
    const match = DEMO_STUDENTS.find((s) => s.regNo === String(regNo)) || DEMO_STUDENTS[1];
    const userObj = {
      ...match,
      role: 'student'
    };
    setCurrentUser(userObj);
    return {
      success: true,
      user: userObj,
      isFirstTime: !match.testCompleted
    };
  };

  const loginAsRole = (role) => {
    if (role === 'warden') {
      setCurrentUser(MOCK_USERS.warden);
      return { success: true, user: MOCK_USERS.warden };
    }
    if (role === 'admin') {
      setCurrentUser(MOCK_USERS.admin);
      return { success: true, user: MOCK_USERS.admin };
    }
    return loginAsStudent('12400002');
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const switchRole = (newRole) => {
    loginAsRole(newRole);
  };

  const updateProfile = (updatedFields) => {
    setCurrentUser((prev) => ({
      ...prev,
      ...updatedFields
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role: currentUser?.role || null,
        isAuthenticated: !!currentUser,
        loginWithCredentials,
        loginAsStudent,
        loginAsRole,
        logout,
        switchRole,
        updateProfile,
        availableStudents: DEMO_STUDENTS
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
