import { lazy, Suspense } from 'react';
import App from './App.jsx';

/*
  One build serves both sites:
  - admin.<domain>  (admin.localhost:5173 in development) -> admin panel
  - everything else                                      -> public website
  The admin code is downloaded only on the admin domain.
*/
const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));
const isAdmin = window.location.hostname.startsWith('admin.');

export default function Root() {
  return isAdmin ? (
    <Suspense fallback={null}>
      <AdminApp />
    </Suspense>
  ) : (
    <App />
  );
}
