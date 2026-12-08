'use client';

import type { ReactNode } from 'react';
import { useAuthContext } from '../src/context/AuthContext';
import { Navigate } from '../src/router';

export function GuestOnly({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? <Navigate to="/" replace /> : children;
}

export function Protected({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export function AdminOnly({ children }: { children: ReactNode }) {
  const { isAuthenticated, isAdmin } = useAuthContext();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return isAdmin ? children : <Navigate to="/dashboard" replace />;
}
