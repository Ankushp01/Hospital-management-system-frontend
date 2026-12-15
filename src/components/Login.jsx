import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { loginUser } from '../axios/service';
import { login } from '../store/authSlice';
import Header from './Header';

function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const authStatus = useSelector((state) => state.auth.status);
    const [submitError, setSubmitError] = useState('');

    const from = location.state?.from?.pathname || '/';

    const handleLogin = async (data) => {
        try {
            setSubmitError('');
            const sessionData = await loginUser(data);
            if (!sessionData?.user) {
                setSubmitError('Invalid credentials');
                return;
            }
            dispatch(login(sessionData));
            navigate(from, { replace: true });
        } catch (err) {
            setSubmitError(err?.response?.data?.message || 'Login failed. Please check your credentials.');
        }
    };

    return (
        <div>
            <Header />
            <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow bg-white">
                {authStatus ? (
                    <p className="text-center text-green-700 font-medium">You are already logged in.</p>
                ) : (
                    <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-800">Sign In</h2>

                        {submitError && (
                            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                                {submitError}
                            </div>
                        )}

                        <div>
                            <label className="block mb-1 font-medium">Email</label>
                            <input
                                type="email"
                                autoComplete="email"
                                {...register('email', { required: 'Email is required' })}
                                className="w-full p-2 border rounded"
                            />
                            {errors.email && (
                                <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                            )}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Password</label>
                            <input
                                type="password"
                                autoComplete="current-password"
                                {...register('password', { required: 'Password is required' })}
                                className="w-full p-2 border rounded"
                            />
                            {errors.password && (
                                <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-blue-600 text-white w-full p-2 rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isSubmitting ? 'Signing in...' : 'Login'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Login;
