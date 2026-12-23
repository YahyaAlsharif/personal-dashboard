import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App';
import { languageOf } from './context/language';
import './styles/index.css';

const root = document.getElementById('root')!;
const page = (
  <StrictMode>
    <App language={languageOf(window.location.pathname)} />
  </StrictMode>
);

// The published page is already rendered (scripts/prerender.mjs); the dev server's is empty.
if (root.firstElementChild) {
  hydrateRoot(root, page);
} else {
  createRoot(root).render(page);
}
