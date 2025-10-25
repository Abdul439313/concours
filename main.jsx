import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '/App.jsx';       // <-- pas "../app.jsx"
import './styles.css';             // <-- le fichier doit être dans src/

const rootElement = document.getElementById('root'); // ❌ pas de "!"
if (!rootElement) {
  throw new Error('Élément #root introuvable dans index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
