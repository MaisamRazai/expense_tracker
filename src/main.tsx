import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@shared/i18n'; // initialize i18next before anything renders
import App from '@app/App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
