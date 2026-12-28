import { Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from '@/context/LanguageProvider';
import { AppRoutes } from '@/routes/AppRoutes';
import { BASE_PATH } from '@/utils/site';

export default function App() {
  return (
    <BrowserRouter basename={BASE_PATH || undefined}>
      <Suspense fallback={<div className="min-h-screen bg-navy-950" />}>
        <LanguageProvider>
          <AppRoutes />
        </LanguageProvider>
      </Suspense>
    </BrowserRouter>
  );
}
