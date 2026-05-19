import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import Layout from './ui/components/layout/Layout/Layout';
import ProtectedRoute from './ui/components/routing/ProtectedRoute/ProtectedRoute';
import HomePage from './ui/pages/home/HomePage/HomePage';
import LoginPage from './ui/pages/auth/LoginPage/LoginPage';
import RegisterPage from './ui/pages/auth/RegisterPage/RegisterPage';
import AccommodationsPage from './ui/pages/accommodation/AccommodationsPage/AccommodationsPage';
import AccommodationDetailsPage from './ui/pages/accommodation/AccommodationDetailsPage/AccommodationDetailsPage';
import HostsPage from './ui/pages/host/HostsPage/HostsPage';
import HostDetailsPage from './ui/pages/host/HostDetailsPage/HostDetailsPage';
import CountriesPage from './ui/pages/country/CountriesPage/CountriesPage';
import CountryDetailsPage from './ui/pages/country/CountryDetailsPage/CountryDetailsPage';
import UsersPage from './ui/pages/user/UsersPage/UsersPage';
import UserDetailsPage from './ui/pages/user/UserDetailsPage/UserDetailsPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      {
        path: 'accommodations',
        element: (
          <ProtectedRoute>
            <AccommodationsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'accommodations/:id',
        element: (
          <ProtectedRoute>
            <AccommodationDetailsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'hosts',
        element: (
          <ProtectedRoute>
            <HostsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'hosts/:id',
        element: (
          <ProtectedRoute>
            <HostDetailsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'countries',
        element: (
          <ProtectedRoute>
            <CountriesPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'countries/:id',
        element: (
          <ProtectedRoute>
            <CountryDetailsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'users',
        element: (
          <ProtectedRoute>
            <UsersPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'users/:id',
        element: (
          <ProtectedRoute>
            <UserDetailsPage />
          </ProtectedRoute>
        ),
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
