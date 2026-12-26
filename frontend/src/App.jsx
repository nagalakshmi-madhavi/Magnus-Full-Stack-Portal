import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import EmployeeFormPage from './pages/EmployeeFormPage';
import EmployeeSearchPage from './pages/EmployeeSearchPage';
import { TabsPage, MenuPage, AutocompletePage, CollapsiblePage } from './pages/MoreBasicPages';
import {
  ImagesPage,
  SliderPage,
  TooltipsPage,
  PopupsPage,
  LinksPage,
  CssPropertiesPage,
  IframesPage,
} from './pages/MoreAdvancedPages';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<HomePage />} />
              <Route path="employees/create" element={<EmployeeFormPage />} />
              <Route path="employees/edit/:id" element={<EmployeeFormPage />} />
              <Route path="employees/search" element={<EmployeeSearchPage />} />
              <Route path="more/tabs" element={<TabsPage />} />
              <Route path="more/menu" element={<MenuPage />} />
              <Route path="more/autocomplete" element={<AutocompletePage />} />
              <Route path="more/collapsible" element={<CollapsiblePage />} />
              <Route path="more/images" element={<ImagesPage />} />
              <Route path="more/slider" element={<SliderPage />} />
              <Route path="more/tooltips" element={<TooltipsPage />} />
              <Route path="more/popups" element={<PopupsPage />} />
              <Route path="more/links" element={<LinksPage />} />
              <Route path="more/css-properties" element={<CssPropertiesPage />} />
              <Route path="more/iframes" element={<IframesPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
