import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import { updateAppointment, removeAppointment, getAppointments } from '../axios/appointment';

function ShowAppointment() {
    const user = useSelector((state) => state.auth.data);
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const isAdmin = user?.profession === 'Admin';
    const isDoctor = user?.profession === 'Doctor';
    const isPatient = user?.profession === 'Patient';

    useEffect(() => {
        if (!user?._id) return;

        let active = true;
        setLoading(true);
        setError('');

        getAppointments()
            .then((data) => {
                if (active) setAppointments(Array.isArray(data) ? data : []);
            })
            .catch((err) => {
                if (active) {
                    setError(err?.response?.data?.message || 'Failed to fetch appointments');
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [user?._id]);

    const formatDate = (date) => {
        const d = new Date(date);
        return Number.isNaN(d.getTime())
            ? date
            : d.toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  timeZone: 'UTC',
              });
    };

    const getStatusBadge = (status = 'Scheduled') => {
        const colors = {
            Scheduled: 'bg-yellow-100 text-yellow-800',
            Confirmed: 'bg-green-100 text-green-800',
            Completed: 'bg-blue-100 text-blue-800',
            Cancelled: 'bg-red-100 text-red-800',
            'No-show': 'bg-gray-200 text-gray-800',
        };
        return (
            <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                    colors[status] || 'bg-gray-100 text-gray-800'
                }`}
            >
                {status}
            </span>
        );
    };

    const handleStatusChange = async (appointment, nextStatus) => {
        try {
            setError('');
            const updated = await updateAppointment(appointment._id, { status: nextStatus });
            setAppointments((prev) =>
                prev.map((app) => (app._id === appointment._id ? updated : app))
            );
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to update appointment status');
        }
    };

    const handleCancel = async (appointmentId) => {
        try {
            setError('');
            const cancelled = await removeAppointment(appointmentId);
            setAppointments((prev) =>
                prev.map((app) => (app._id === appointmentId ? cancelled : app))
            );
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to cancel appointment');
        }
    };

    return (
        <div>
            <Header />
            <div className="max-w-4xl mx-auto p-6">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                    {isAdmin
                        ? 'All Appointments'
                        : isDoctor
                        ? 'Patient Appointments'
                        : 'My Appointments'}
                </h2>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                        {error}
                    </div>
                )}

                {loading ? (
                    <p className="text-gray-600">Loading appointments...</p>
                ) : appointments.length === 0 ? (
                    <p className="text-gray-600">No appointments found.</p>
                ) : (
                    <div className="space-y-4">
                        {appointments.map((appointment) => {
                            const isActive =
                                appointment.status === 'Scheduled' ||
                                appointment.status === 'Confirmed';

                            return (
                                <div
                                    key={appointment._id}
                                    className="bg-white border rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                                >
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            {getStatusBadge(appointment.status)}
                                            <span className="text-sm text-gray-500">
                                                {formatDate(appointment.date)} at {appointment.timeSlot}
                                            </span>
                                        </div>
                                        {(isAdmin || isDoctor) && (
                                            <p className="text-sm text-gray-700">
                                                <strong>Patient:</strong> {appointment.patientName}
                                            </p>
                                        )}
                                        {(isAdmin || isPatient) && (
                                            <p className="text-sm text-gray-700">
                                                <strong>Doctor:</strong> {appointment.doctorName}
                                            </p>
                                        )}
                                        {appointment.notes && (
                                            <p className="text-xs text-gray-500">
                                                Notes: {appointment.notes}
                                            </p>
                                        )}
                                    </div>

                                    {isActive && (
                                        <div className="flex flex-wrap gap-2">
                                            {(isDoctor || isAdmin) &&
                                                appointment.status === 'Scheduled' && (
                                                    <button
                                                        onClick={() =>
                                                            handleStatusChange(appointment, 'Confirmed')
                                                        }
                                                        className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                                                    >
                                                        Confirm
                                                    </button>
                                                )}
                                            {(isDoctor || isAdmin) &&
                                                appointment.status === 'Confirmed' && (
                                                    <>
                                                        <button
                                                            onClick={() =>
                                                                handleStatusChange(appointment, 'Completed')
                                                            }
                                                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                                                        >
                                                            Complete
                                                        </button>
                                                        <button
                                                            onClick={() =>
                                                                handleStatusChange(appointment, 'No-show')
                                                            }
                                                            className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700"
                                                        >
                                                            No-show
                                                        </button>
                                                    </>
                                                )}
                                            {(isPatient || isDoctor || isAdmin) && (
                                                <>
                                                    <button
                                                        onClick={() =>
                                                            navigate('/appointment', {
                                                                state: appointment,
                                                            })
                                                        }
                                                        className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600"
                                                    >
                                                        Reschedule
                                                    </button>
                                                    <button
                                                        onClick={() => handleCancel(appointment._id)}
                                                        className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                                                    >
                                                        Cancel
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ShowAppointment;
