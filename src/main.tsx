import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/600.css';
import '@fontsource/vazirmatn/700.css';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

async function loadPrimaryFont(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) {
    return;
  }

  const sample = 'وزیرمتن کنوانسیون ملی نودوسه ۱۲۳۴۵۶۷۸۹۰ Abc';
  const requests = [
    document.fonts.load('400 16px "Vazirmatn"', sample),
    document.fonts.load('500 16px "Vazirmatn"', sample),
    document.fonts.load('700 16px "Vazirmatn"', sample),
  ];

  await Promise.race([
    Promise.allSettled(requests),
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1500);
    }),
  ]);
}

void loadPrimaryFont().then(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});
