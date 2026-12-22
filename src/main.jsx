import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { loadContent } from './services/content'
import './index.css'

/*
  One build serves both the website and the admin panel.
  Admin opens either way:
    - admin.<domain>              (production with a custom domain)
    - <domain>/admin              (works on a plain *.vercel.app URL, no sub-domain needed)
  The admin code is only downloaded when the admin panel is opened.
*/
const { hostname, pathname } = window.location;
const hostAdmin = hostname.startsWith('admin.');
const pathAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
const isAdmin = hostAdmin || pathAdmin;
const basename = pathAdmin && !hostAdmin ? '/admin' : '/';

const AdminApp = lazy(() => import('./admin/AdminApp.jsx'));

const root = ReactDOM.createRoot(document.getElementById('root'));

// Admin changes are loaded first, so the page never flashes the old values.
loadContent().finally(() => {
  root.render(
    <React.StrictMode>
      <BrowserRouter basename={basename}>
        {isAdmin ? (
          <Suspense fallback={null}>
            <AdminApp />
          </Suspense>
        ) : (
          <App />
        )}
      </BrowserRouter>
    </React.StrictMode>,
  );
});
