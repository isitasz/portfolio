import React from 'react';
import { createRoot } from 'react-dom/client';
import { DesktopProvider } from './DesktopContext.jsx';
import { Desktop } from './Desktop.jsx';
import './fontawesome.css';
import './original.css';
import './sparkle-trail.js';
import './mewtwo-cursor.js';

createRoot(document.getElementById('root')).render(
  <DesktopProvider>
    <Desktop />
  </DesktopProvider>
);
