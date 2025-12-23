import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { registerUser } from '../axios/service';
import { login } from '../store/authSlice';
// import userLogin from '../components/Login'
import { loginUser } from '../axios/service';
import Header from './Header';

function Register() {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting }
    } = useForm();

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const authStatus = useSelector(state => state.auth.status);
    const role = watch('profession');
    const [searchParams] = useSearchParams();
    const [submitError, setSubmitError] = useState('');
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [avatarFile, setAvatarFile] = useState(null);



    // Pre-fill email from query param
    useEffect(() => {
        const emailFromQuery = searchParams.get('email');
        if (emailFromQuery) setValue('email', emailFromQuery);
    }, [searchParams, setValue]);

    const handleRegister = async (data) => {
        try {
            setSubmitError('');
            const payload = { ...data, avatar: avatarFile }; // add the file here
            const user = await registerUser(payload);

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
                            <label className="block mb-1 font-medium">Profile Picture (optional)</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        setAvatarPreview(URL.createObjectURL(file));
                                        setAvatarFile(file); // <-- this is key
                                    }
                                }}
                                className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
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
                                <option value="">-- Select Role --</option>
                                <option value="Doctor">Doctor</option>
                                <option value="Staff">Staff</option>
                                <option value="Patient">Patient</option>
                            </select>
                            <ErrorMessage error={errors.profession} />
                        </div>

                        {role === "Doctor" && (
                            <>
                                <div>
                                    <label className="block mb-1 font-medium">Specialization *</label>
                                    <input
                                        type="text"
                                        {...register('specialization', {
                                            required: "Specialization is required"
                                        })}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                        placeholder="e.g., Cardiology, Pediatrics"
                                    />
                                    <ErrorMessage error={errors.specialization} />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium">Age *</label>
                                    <input
                                        type="number"
                                        {...register('age', {
                                            required: "Age is required",
                                            min: { value: 25, message: "Age must be at least 25" },
                                            max: { value: 80, message: "Please enter a valid age" }
                                        })}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                    />
                                    <ErrorMessage error={errors.age} />
                                </div>
                                {/* <div>
                                    <label className="block mb-1 font-medium">City</label>
                                    <input
                                        type="text"
                                        {...register('city')}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                        placeholder="Enter your city"
                                    />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium">Hospital</label>
                                    <input
                                        type="text"
                                        {...register('hospital')}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                        placeholder="Enter hospital name"
                                    />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium">Hospital</label>
                                    <input
                                        type="text"
                                        {...register('hospital')}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                        placeholder="Enter hospital name"
                                    />
                                </div>*/}
                            </>
                        )}

                        {role === "Staff" && (
                            <>
                                <div>
                                    <label className="block mb-1 font-medium">Work Role</label>
                                    <input
                                        type="text"
                                        {...register('work')}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                        placeholder="e.g., Nurse, Receptionist, Technician"
                                    />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium">Date of Joining</label>
                                    <input
                                        type="date"
                                        {...register('dateOfJoining')}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                    />
                                </div>
                            </>
                        )}

                        {role === "Patient" && (
                            <>
                                <div>
                                    <label className="block mb-1 font-medium">Gender *</label>
                                    <select
                                        {...register('gender', { required: "Gender is required" })}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                    >
                                        <option value="">-- Select Gender --</option>
                                        <option value="M">Male</option>
                                        <option value="F">Female</option>
                                        <option value="N">Other</option>
                                    </select>
                                    <ErrorMessage error={errors.gender} />
                                </div>
                                <div>
                                    <label className="block mb-1 font-medium">Age *</label>
                                    <input
                                        type="number"
                                        {...register('age', {
                                            required: "Age is required",
                                            min: { value: 1, message: "Age must be at least 1" },
                                            max: { value: 120, message: "Please enter a valid age" }
                                        })}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                    />
                                    <ErrorMessage error={errors.age} />
                                </div>
                                {/* <div>
                                    <label className="block mb-1 font-medium">Doctor</label>
                                    <input
                                        type="text"
                                        {...register('doctor')}
                                        className="w-full p-2 border rounded-md focus:ring focus:ring-blue-200"
                                        placeholder="Assigned doctor (optional)"
                                    />
                                </div> */}
                            </>
                        )}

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

export default Register;