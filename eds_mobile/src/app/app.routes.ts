import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'admin-dashboard',
    loadComponent: () =>
      import('./pages/admin-dashboard/admin-dashboard.page').then((m) => m.AdminDashboardPage),
  },
  {
    path: 'faculty-dashboard',
    loadComponent: () =>
      import('./pages/faculty-dashboard/faculty-dashboard.page').then((m) => m.FacultyDashboardPage),
  },
  {
    path: 'admin/manage-exams',
    loadComponent: () =>
      import('./pages/admin/manage-exams/manage-exams.page').then((m) => m.ManageExamsPage),
  },
  {
    path: 'admin/manage-faculty',
    loadComponent: () =>
      import('./pages/admin/manage-faculty/manage-faculty.page').then((m) => m.ManageFacultyPage),
  },
  {
    path: 'faculty/select-exams',
    loadComponent: () =>
      import('./pages/faculty/select-exams/select-exams.page').then((m) => m.SelectExamsPage),
  },
  {
    path: 'dashboard',
    redirectTo: 'faculty-dashboard',
    pathMatch: 'full'
  },
  {
    path: 'test',
    loadComponent: () =>
      import('./pages/test/test.page').then((m) => m.TestPage),
  },
  {
    path: 'folder/:id',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
  },
];
