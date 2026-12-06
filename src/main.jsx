import React from 'react';
import { createRoot } from 'react-dom/client';
import '../style.css';
import '../about.css';
import '../experience.css';
import '../section-headings.css';
import '../testimonials.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
