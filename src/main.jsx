import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '../tailwind.css';
import '../style.css';
import '../about.css';
import '../experience.css';
import '../section-headings.css';
import '../testimonials.css';
import './styles/vivid-upgrade.css';
import App from './App.jsx';

const root = document.getElementById('root');
// Production builds ship prerendered markup (scripts/prerender.mjs): hydrate it.
// Dev server and unrendered builds start from an empty root.
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
