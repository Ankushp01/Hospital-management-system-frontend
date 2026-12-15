import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { registerUser } from '../axios/service';
import { login } from '../store/authSlice';
import Header from './Header';

function Register() {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm();

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const authStatus = useSelector((state) => state.auth.status);
    const [searchParams] = useSearchParams();
    const [submitError, setSubmitError] = useState('');
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [avatarFile, setAvatarFile] = useState(null);

    useEffect(() => {
        const emailFromQuery = searchParams.get('email');
        if (emailFromQuery) setValue('email', emailFromQuery);
    }, [searchParams, setValue]);

    const handleRegister = async (data) => {
        try {
            setSubmitError('');
            const sessionData = await registerUser({ ...data, avatar: avatarFile });
            if (!sessionData?.user) {
                setSubmitError('Registration failed.');
                return;
            }
            dispatch(login(sessionData));
            navigate('/');
        } catch (err) {
            setSubmitError(
                err?.response?.data?.message || 'Registration error. Please try again.'
            );
        }
    };

    const ErrorMessage = ({ error }) =>
        error ? <p className="text-red-600 text-sm mt-1">{error.message}</p> : null;

    return (
        <div>
            <Header />
            <div className="max-w-xl mx-auto mt-12 p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
                {authStatus ? (
                    <p className="text-center text-lg font-semibold text-green-700">
                        You are already registered!
                    </p>
                ) : (
                    <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
                        <h2 className="text-xl font-semibold text-gray-800">Patient Registration</h2>

                        {submitError && (
                            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                                {submitError}
                            </div>
                        )}

                        <div>
                            <label className="block mb-1 font-medium">Full Name *</label>
                            <input
                                type="text"
                                {...register('fullName', {
                                    required: 'Full name is required',
                                    minLength: { value: 2, message: 'Name must be at least 2 characters' },
                                })}
                                className="w-full p-2 border rounded-md"
                            />
                            <ErrorMessage error={errors.fullName} />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Profile Picture (optional)</label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setAvatarPreview(URL.createObjectURL(file));
                                        setAvatarFile(file);
                                    }
                                }}
                                className="w-full p-2 border rounded-md"
                            />
                            {avatarPreview && (
                                <img
                                    src={avatarPreview}
                                    alt="Avatar Preview"
                                    className="mt-2 w-20 h-20 object-cover rounded-full border shadow"
                                />
                            )}
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Email *</label>
                            <input
                                type="email"
                                {...register('email', {
                                    required: 'Email is required',
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: 'Please enter a valid email address',
                                    },
                                })}
                                className="w-full p-2 border rounded-md"
                            />
                            <ErrorMessage error={errors.email} />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Password *</label>
                            <input
                                type="password"
                                autoComplete="new-password"
                                {...register('password', {
                                    required: 'Password is required',
                                    minLength: { value: 8, message: 'Password must be at least 8 characters' },
                                })}
                                className="w-full p-2 border rounded-md"
                            />
                            <ErrorMessage error={errors.password} />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block mb-1 font-medium">Age</label>
                                <input
                                    type="text"
                                    {...register('age')}
                                    className="w-full p-2 border rounded-md"
                                />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium">Gender</label>
                                <select {...register('gender')} className="w-full p-2 border rounded-md">
                                    <option value="">Select</option>
                                    <option value="M">Male</option>
                                    <option value="F">Female</option>
                                    <option value="N">Prefer not to say</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isSubmitting ? 'Creating account...' : 'Register as Patient'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Register;
