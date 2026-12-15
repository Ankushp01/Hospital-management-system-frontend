import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { createUserByAdmin } from '../axios/service';
import Header from './Header';

function AdminRegister() {
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: { profession: 'Doctor' },
    });

    const profession = watch('profession');
    const [submitError, setSubmitError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const handleProvision = async (data) => {
        try {
            setSubmitError('');
            setSuccessMsg('');
            const created = await createUserByAdmin(data);
            setSuccessMsg(`Created ${created.profession} account for ${created.email}`);
            reset({ profession: data.profession });
        } catch (err) {
            setSubmitError(err?.response?.data?.message || 'Failed to provision user account.');
        }
    };

    const ErrorMessage = ({ error }) =>
        error ? <p className="text-red-600 text-sm mt-1">{error.message}</p> : null;

    return (
        <div>
            <Header />
            <div className="max-w-xl mx-auto mt-12 p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    Admin: Provision User Account
                </h2>

                {submitError && (
                    <div className="p-3 mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                        {submitError}
                    </div>
                )}
                {successMsg && (
                    <div className="p-3 mb-4 bg-green-50 border border-green-200 text-green-700 text-sm rounded">
                        {successMsg}
                    </div>
                )}

                <form onSubmit={handleSubmit(handleProvision)} className="space-y-4">
                    <div>
                        <label className="block mb-1 font-medium">Role *</label>
                        <select {...register('profession')} className="w-full p-2 border rounded-md">
                            <option value="Doctor">Doctor</option>
                            <option value="Staff">Staff</option>
                            <option value="Patient">Patient</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Full Name *</label>
                        <input
                            type="text"
                            {...register('fullName', { required: 'Full name is required' })}
                            className="w-full p-2 border rounded-md"
                        />
                        <ErrorMessage error={errors.fullName} />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Email *</label>
                        <input
                            type="email"
                            {...register('email', { required: 'Email is required' })}
                            className="w-full p-2 border rounded-md"
                        />
                        <ErrorMessage error={errors.email} />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Password *</label>
                        <input
                            type="password"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: { value: 8, message: 'Minimum 8 characters' },
                            })}
                            className="w-full p-2 border rounded-md"
                        />
                        <ErrorMessage error={errors.password} />
                    </div>

                    {profession === 'Doctor' && (
                        <>
                            <div>
                                <label className="block mb-1 font-medium">Specialization *</label>
                                <input
                                    type="text"
                                    {...register('specialization', {
                                        required: 'Specialization is required for Doctors',
                                    })}
                                    className="w-full p-2 border rounded-md"
                                />
                                <ErrorMessage error={errors.specialization} />
                            </div>
                            <div>
                                <label className="block mb-1 font-medium">City</label>
                                <input
                                    type="text"
                                    {...register('city')}
                                    className="w-full p-2 border rounded-md"
                                />
                            </div>
                        </>
                    )}

                    {profession === 'Staff' && (
                        <div>
                            <label className="block mb-1 font-medium">Work Role *</label>
                            <input
                                type="text"
                                {...register('work', { required: 'Work role is required for Staff' })}
                                className="w-full p-2 border rounded-md"
                            />
                            <ErrorMessage error={errors.work} />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                        {isSubmitting ? 'Creating...' : 'Create Account'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AdminRegister;
