import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import TrialPage from './bdr-page/TrialPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TrialPage />
  </StrictMode>,
);
