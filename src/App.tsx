import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import { LandingPage } from './pages/LandingPage';
import { DownloadAthletePage } from './pages/DownloadAthletePage';
import { DownloadCoachPage } from './pages/DownloadCoachPage';
import { FitnessIncomeIdeasPage } from './pages/FitnessIncomeIdeasPage';
import { BmrCalculatorPage } from './pages/BmrCalculatorPage';
import { CoachListPage } from './pages/CoachListPage';
import { CoachLandingPage } from './pages/CoachLandingPage';
import { CoachDownloadPage } from './pages/CoachDownloadPage';
import { ExerciseListPage } from './pages/ExerciseListPage';
import { ExerciseDetailPage } from './pages/ExerciseDetailPage';
import { AthleteLoginPage } from './pages/AthleteLoginPage';
import { AthleteOtpPage } from './pages/AthleteOtpPage';
import { PrePaymentPage } from './pages/PrePaymentPage';
import { VerifyPaymentFromSitePage } from './pages/VerifyPaymentFromSitePage';
import { ZarinpalVerifyPage } from './pages/ZarinpalVerifyPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { ProgramPdfPage } from './pages/ProgramPdfPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  useEffect(() => {
    AOS.init({
      once: false,
      duration: 800,
      offset: 100,
    });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/download" element={<DownloadAthletePage />} />
        <Route path="/download-coach" element={<DownloadCoachPage />} />
        <Route path="/fitness-income-ideas" element={<FitnessIncomeIdeasPage />} />
        <Route path="/bmr" element={<BmrCalculatorPage />} />

        <Route path="/coaches" element={<CoachListPage />} />
        <Route path="/coach/:slug" element={<CoachLandingPage />} />
        <Route path="/coach/:slug/download" element={<CoachDownloadPage />} />

        <Route path="/exercises" element={<ExerciseListPage />} />
        <Route path="/exercises/:slug" element={<ExerciseDetailPage />} />

        <Route path="/login" element={<AthleteLoginPage />} />
        <Route path="/login/verify" element={<AthleteOtpPage />} />

        <Route path="/checkout/:slug/:serviceId" element={<PrePaymentPage />} />
        <Route path="/verify-payment" element={<VerifyPaymentFromSitePage />} />
        <Route path="/payment/verify" element={<ZarinpalVerifyPage />} />

        <Route path="/program/:wpkey" element={<ProgramDetailPage />} />
        <Route path="/programpdf/:wpkey" element={<ProgramPdfPage />} />
        <Route path="/programt/:wpkey" element={<ProgramDetailPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
