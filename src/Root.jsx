import { lazy, Suspense } from 'react';
import App from './App.jsx';

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

/** Shows the admin panel on the admin domain or /admin path, otherwise the website. */
export default function Root({ isAdmin }) {
  return isAdmin ? (
    <Suspense fallback={null}>
      <AdminApp />
    </Suspense>
  ) : (
    <App />
  );
}
