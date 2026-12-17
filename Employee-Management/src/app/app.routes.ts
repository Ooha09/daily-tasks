
import { Routes } from '@angular/router';

// Import Components
import { Login } from './components/login/login';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './components/employee-dashboard/employee-dashboard';
import { EmployeeList } from './components/employee-list/employee-list';
import { Unauthorized } from './components/unauthorized/unauthorized';

// Import Route Guards
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [

  // Default Route
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Login Page - Public
  {
    path: 'login',
    component: Login
  },

  // Admin Dashboard - Admin Only
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard, roleGuard],
    data: { role: 'ADMIN' }
  },

  // Employee List - Admin Only
  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [authGuard, roleGuard],
    data: { role: 'ADMIN' }
  },

  // Employee Dashboard - Employee Only
  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [authGuard, roleGuard],
    data: { role: 'EMPLOYEE' }
  },

  // Unauthorized Page - Public
  {
    path: 'unauthorized',
    component: Unauthorized
  },

  // Wildcard Route
  {
    path: '**',
    redirectTo: 'login'
  }

];
