import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import Header from './Header';

export default function ProtectedRoute({ children, allowedRoles = null }) {
    const { status, data: user, initializing } = useSelector((state) => state.auth);
    const location = useLocation();

    if (initializing) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-600">
                Restoring session...
            </div>
        );
    }

    if (!status || !user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (Array.isArray(allowedRoles) && allowedRoles.length > 0) {
        if (!allowedRoles.includes(user.profession)) {
            return (
                <div>
                    <Header />
                    <div className="max-w-lg mx-auto mt-12 p-6 bg-red-50 border border-red-200 rounded-lg text-center">
                        <h2 className="text-xl font-semibold text-red-700 mb-2">Access Denied</h2>
                        <p className="text-gray-700">
                            You do not have permission to view this page ({user.profession}).
                        </p>
                    </div>
                </div>
            );
        }
    }

    return children;
}
