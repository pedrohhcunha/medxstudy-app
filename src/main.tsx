import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Hotjar from '@hotjar/browser';
import './index.css';
import { App } from '@/app';

Hotjar.init(6673992, 6);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
