import './App.css';
import React, { useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Register from './components/Register';
import Login from './components/Login';
import Home from './components/Home';
import DoctorList from './components/doctorList';
import AppointmentForm from './components/AppointmentForm';
import ShowAppointment from './components/ShowAppointment';
import Profile from './components/Profile';
import AdminRegister from './components/AdminRegister';
import Dashboard from './components/Dashboard';
import MedForPatient from './components/MedForPatient';
import Prescription from './components/Prescription';
import ProtectedRoute from './components/ProtectedRoute';
import { registerAuthHandlers } from './axios/axios';
import { refreshSession } from './axios/service';
import { login, logout, setInitializing } from './store/authSlice';

const router = createBrowserRouter([
    {
        path: '/',
        children: [
            { path: '', element: <Home /> },
            { path: 'login', element: <Login /> },
            { path: 'register', element: <Register /> },
            { path: 'doctor', element: <DoctorList /> },
            {
                path: 'appointment',
                element: (
                    <ProtectedRoute allowedRoles={['Patient']}>
                        <AppointmentForm />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'myappointment',
                element: (
                    <ProtectedRoute allowedRoles={['Patient', 'Doctor', 'Admin', 'Staff']}>
                        <ShowAppointment />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'prescription',
                element: (
                    <ProtectedRoute allowedRoles={['Patient', 'Doctor', 'Admin']}>
                        <Prescription />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'prescriptionByDoctor',
                element: (
                    <ProtectedRoute allowedRoles={['Doctor']}>
                        <MedForPatient />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'profile',
                element: (
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'admin',
                element: (
                    <ProtectedRoute allowedRoles={['Admin']}>
                        <AdminRegister />
                    </ProtectedRoute>
                ),
            },
            {
                path: 'dashboard',
                element: (
                    <ProtectedRoute allowedRoles={['Admin']}>
                        <Dashboard />
                    </ProtectedRoute>
                ),
            },
        ],
    },
]);

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        registerAuthHandlers({
            onRefreshed: (sessionData) => dispatch(login(sessionData)),
            onExpired: () => dispatch(logout()),
        });

        let active = true;
        refreshSession()
            .then((sessionData) => {
                if (active && sessionData?.user) {
                    dispatch(login(sessionData));
                } else if (active) {
                    dispatch(logout());
                }
            })
            .catch(() => {
                if (active) {
                    dispatch(logout());
                }
            })
            .finally(() => {
                if (active) {
                    dispatch(setInitializing(false));
                }
            });

        return () => {
            active = false;
        };
    }, [dispatch]);

    return <RouterProvider router={router} />;
}

export default App;
