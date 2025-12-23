import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { registerAdmin } from '../axios/service';
import { login } from '../store/authSlice';
// import userLogin from '../components/Login'
import { loginUser } from '../axios/service';
import Header from './Header';

function AdminRegister() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm();

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const authStatus = useSelector(state => state.auth.status);
    const [submitError, setSubmitError] = useState('');

    const handleRegister = async (data) => {
        try {
            setSubmitError('');
            const user = await registerAdmin(data);

            if (!user) {
                setSubmitError("Registration failed");
                return;
            }

            const { email, password } = data;
            const lg = await loginUser({ email, password });
            console.log(lg);

            navigate('/');
            dispatch(login(user));
        } catch (err) {
            console.error('Registration error:', err);
            setSubmitError(
                err.response?.data?.message || "Registration error. Please try again."
            );
        }
    };

    const ErrorMessage = ({ error }) => (
        error ? <p className="text-red-600 text-sm mt-1">{error.message}</p> : null
    );

    return (
        <div>
            <Header />
            <div className="max-w-xl mx-auto mt-12 p-6 border border-gray-200 rounded-lg shadow-sm">
                {authStatus ? (
                    <p className="text-center text-lg font-semibold text-green-700">
                        You are already registered!
                    </p>
                ) : (
                    <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
                        <div>
                            <label className="block mb-1 font-medium">Full Name *</label>
                            <input
                                type="text"
                                {...register('fullName', {
                                    required: "Full name is required",
                                    minLength: { value: 2, message: "Name must be at least 2 characters" }
                                })}
                                className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                            />
                            <ErrorMessage error={errors.fullName} />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Email *</label>
                            <input
                                type="email"
                                {...register('email', {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: "Please enter a valid email address"
                                    }
                                })}
                                className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                            />
                            <ErrorMessage error={errors.email} />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Password *</label>
                            <input
                                type="password"
                                {...register('password', {
                                    required: "Password is required",
                                    minLength: { value: 6, message: "Password must be at least 6 characters" }
                                })}
                                className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                            />
                            <ErrorMessage error={errors.password} />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Profession *</label>
                            <select
                                {...register('profession', { required: "Profession is required" })}
                                className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                            >
                                <option value="Admin" selected >Admin</option>
                            </select>
                            <ErrorMessage error={errors.profession} />
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? "Registering..." : "Register"}
                        </button>

                        {submitError && (
                            <div className="text-red-600 text-sm mt-2 p-2 bg-red-50 rounded">
                                {submitError}
                            </div>
                        )}
                    </form>
                )}
            </div>
        </div>
    );
}

export default AdminRegister;