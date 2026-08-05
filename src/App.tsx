import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DocumentLanguage } from '@/components/DocumentLanguage'
import { RequireUserType } from '@/components/RequireUserType'
import { AppLayout } from '@/layouts/AppLayout'
import { CityFitEntryPage } from '@/pages/CityFitEntryPage'
import { CityTypeResultPage } from '@/pages/CityTypeResultPage'
import { JobComparisonPage } from '@/pages/JobComparisonPage'
import { MatchingPage } from '@/pages/MatchingPage'
import { ConfirmationPage } from '@/pages/ConfirmationPage'
import { PriorityConfirmationPage } from '@/pages/PriorityConfirmationPage'
import { QuestionnairePage } from '@/pages/QuestionnairePage'
import { RegistrationPage } from '@/pages/RegistrationPage'
import { ResultsPage } from '@/pages/ResultsPage'
import { TrialDayPage } from '@/pages/TrialDayPage'
import { UserTypePage } from '@/pages/UserTypePage'

function App() {
  return (
    <BrowserRouter>
      <DocumentLanguage />
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate replace to="/user-type" />} />
          <Route path="/user-type" element={<UserTypePage />} />
          <Route element={<RequireUserType />}>
            <Route path="/jobs" element={<JobComparisonPage />} />
            <Route path="/city-fit" element={<CityFitEntryPage />} />
            <Route path="/questionnaire" element={<QuestionnairePage />} />
            <Route path="/priorities" element={<PriorityConfirmationPage />} />
            <Route path="/city-type" element={<CityTypeResultPage />} />
            <Route path="/matching" element={<MatchingPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/trial" element={<TrialDayPage />} />
            <Route path="/registration" element={<RegistrationPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
          </Route>
          <Route path="*" element={<Navigate replace to="/user-type" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
