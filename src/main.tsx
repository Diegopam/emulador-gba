import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';

window.addEventListener('error', (e) => {
  document.body.innerHTML = `<div style="color:red; padding:20px; font-family:monospace; font-size:16px;">Global Error: ${e.message}<br/>${e.error?.stack}</div>`;
});

import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
