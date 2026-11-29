import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App';

import './index.css';

const rootElement = document.getElementById('root')!;
const app = <App ssrPath={window.location.pathname} />;

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
