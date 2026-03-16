import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './core/App.tsx';
import 'virtual:css-resolve';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
