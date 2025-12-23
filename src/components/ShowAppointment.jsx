import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Header from './Header';
import { updateAppointment, removeAppointment, getAppointments } from '../axios/appointment';
import { useNavigate } from 'react-router-dom';

function ShowAppointment() {
    const user = useSelector(state => state.auth.data);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate()

    const isAdmin = user?.profession === 'Admin';
    const isDoctor = user?.profession === 'Doctor';
    const isPatient = user?.profession === 'Patient';

    useEffect(() => {
        if (!user?._id) return;

        const fetchAppointments = async () => {
            try {
                setLoading(true);
                setError('');
                const response = await getAppointments();
                const data = response.data || [];
                setAppointments(data);
            } catch (err) {
                setError(err?.response?.data?.message || 'Failed to fetch appointments');
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, [user?._id]);

    const formatDate = (date) => {
        try {
            return new Date(date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            });
        } catch {
            return date;
        }
    };

    const getStatusBadge = (status = 'unknown') => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            confirmed: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800',
            completed: 'bg-blue-100 text-blue-800',
        };
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
        );
    };

    const updating = async (appointment) => {
        try {
            const update = await updateAppointment(appointment._id, { ...appointment, confirmationByDoctor: 'confirmed' })

            if (!update) {
                console.log('update Failed');
            }
            setAppointments(prev =>
                prev.map(app =>
                    app._id === appointment._id ? { ...app, confirmationByDoctor: 'confirmed' } : app
                )
            );
        } catch (error) {
            console.log(error);
        }
    }

    const deleting = async (appointmentId) => {
        try {
            const update = await removeAppointment(appointmentId)

            if (!update) {
                console.log('update Failed');
            }
            setAppointments(prev => prev.filter(app => app._id !== appointmentId));
        } catch (error) {
            console.log(error);
        }
    }

    const renderRoleTitle = () => {
        if (isAdmin) return 'All Appointments';
        if (isDoctor) return 'Patient Appointments';
        return 'My Appointments';
    };

    const renderEmptyMessage = () => {
        const messages = {
            Doctor: 'No patients have booked appointments with you yet.',
            Patient: "You haven't made any appointments yet.",
            Admin: 'No appointments in the system yet.',
        };
        return messages[user.profession] || 'No appointments found.';
    };

    const renderNames = (appointment) => {
        if (isAdmin) {
            return (
                <>
                    <p>Doctor: <span className="text-blue-600">{appointment.doctor}</span></p>
                    <p>Patient: <span className="text-blue-600">{appointment.patientName}</span></p>
                </>
            );
        }
        const label = isDoctor ? 'Patient' : 'Doctor';
        const name = isDoctor ? appointment.patientName : appointment.doctor;
        return <p>{label}: <span className="text-blue-600">{name}</span></p>;
    };

    if (!user) {
        return (
            <div className="max-w-2xl mx-auto mt-6 p-4 bg-white shadow rounded-lg">
                <p className="text-center text-gray-500">Please log in to view appointments.</p>
            </div>
        );
    }

    return (
        <div>
            <Header />
            <div className="bg-blue-600 text-white p-4">
                <h1 className="text-2xl font-bold">{renderRoleTitle()}</h1>
            </div>

            <div className="max-w-4xl mx-auto mt-6 p-4">
                {loading && (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-2 text-gray-600">Loading appointments...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        <p className="font-medium">Error:</p>
                        <p>{error}</p>
                    </div>
                )}

                {!loading && !error && appointments.length === 0 && (
                    <div className="text-center py-8">
                        <div className="text-gray-400 text-6xl mb-4">📅</div>
                        <p className="text-gray-500 text-lg">No appointments found</p>
                        <p className="text-gray-400 text-sm mt-2">{renderEmptyMessage()}</p>
                    </div>
                )}

                {!loading && !error && appointments.length > 0 && (
                    <div className="space-y-4">
                        {appointments.map((appointment, index) => (
                            <div
                                key={appointment._id || index}
                                className="border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex-1 space-y-1">
                                        <h3 className="font-semibold text-lg text-gray-800">
                                            {renderNames(appointment)}
                                        </h3>
                                    </div>
                                    <div>{getStatusBadge(appointment.status)}</div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                    <div>
                                        <span className="font-medium text-gray-600">Date:</span>
                                        <p className="text-gray-800">{formatDate(appointment.date)}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-600">Time:</span>
                                        <p className="text-gray-800">{appointment.timeSlot}</p>
                                    </div>
                                    {isPatient && (
                                        <div>
                                            <span className="font-medium text-gray-600">Doctor:</span>
                                            <p className="text-gray-800">{appointment.doctor}</p>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-4 flex space-x-2">
                                    {appointment.confirmationByDoctor === 'pending' && (isDoctor || isAdmin) && (
                                        <>
                                            <button className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors"
                                                onClick={() => (updating(appointment))}
                                            >
                                                Confirm
                                            </button>
                                            <button className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
                                                onClick={() => (deleting(appointment._id))}
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    )}
                                    {appointment.confirmationByDoctor !== 'pending' && (
                                        <>
                                            <p className="font-semibold text-md text-gray-800">
                                                Doctor's confirmation: <p className="inline font-semibold text-lg text-green-500">{appointment.confirmationByDoctor}</p>
                                            </p>
                                            <button className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
                                                onClick={() => (deleting(appointment._id))}
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    )}
                                    <button
                                        className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
                                        onClick={() => {
                                            navigate('/appointment', { state: appointment })
                                        }}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ShowAppointment;
