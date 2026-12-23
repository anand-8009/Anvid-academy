import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { applyBrandTheme } from './config/brand';
import './index.css';

applyBrandTheme();

createRoot(document.getElementById('root')!).render(<App />);
