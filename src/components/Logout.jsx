import React from 'react';
import { logoutUser } from '../axios/service';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

function Logout() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch {
            // Even if server session already expired, clear client state
        } finally {
            dispatch(logout());
            navigate('/login');
        }
    };

    return (
        <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl"
        >
            Logout
        </button>
    );
}

export default Logout;
