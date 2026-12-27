import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/anton/latin-400.css';
import '@fontsource/overpass/latin-900.css';
import '@fontsource-variable/archivo/wght.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/dialog.css';
import './styles/motion.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
