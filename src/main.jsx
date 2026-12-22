import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import Root from './Root.jsx'
import { loadContent } from './services/content'
import './index.css'

/*
  One build serves both the website and the admin panel.
  Admin opens either way:
    - admin.<domain>   (production with a custom domain)
    - <domain>/admin   (works on a plain *.vercel.app URL, no sub-domain needed)
*/
const { hostname, pathname } = window.location;
const hostAdmin = hostname.startsWith('admin.');
const pathAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
const isAdmin = hostAdmin || pathAdmin;
const basename = pathAdmin && !hostAdmin ? '/admin' : '/';

// Admin changes are loaded first, so the page never flashes the old values.
loadContent().finally(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <BrowserRouter basename={basename}>
        <Root isAdmin={isAdmin} />
      </BrowserRouter>
    </React.StrictMode>,
  );
});
