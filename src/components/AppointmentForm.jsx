import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { makeAppointment, updateAppointment } from '../axios/appointment';
import { getDoctorLists } from '../axios/service';
import Header from './Header';
import { useLocation, useNavigate } from 'react-router-dom';

const DEFAULT_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00'];

function AppointmentForm() {
    const location = useLocation();
    const navigate = useNavigate();
    const details = location.state || null;
    const isEditingExisting = Boolean(details && details._id);

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        const d = new Date(dateStr);
        return Number.isNaN(d.getTime()) ? '' : d.toISOString().split('T')[0];
    };

    const [form, setForm] = useState({
        doctorId: details?.doctorId || '',
        date: details?.date ? formatDate(details.date) : '',
        timeSlot: details?.timeSlot || '',
        notes: details?.notes || '',
    });

    const [doctorLists, setDoctorLists] = useState([]);
    const [loadingDoctors, setLoadingDoctors] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        getDoctorLists()
            .then((doctors) => {
                if (active) setDoctorLists(Array.isArray(doctors) ? doctors : []);
            })
            .catch(() => {
                if (active) setError('Failed to load doctors list.');
            })
            .finally(() => {
                if (active) setLoadingDoctors(false);
            });
        return () => {
            active = false;
        };
    }, []);

    const selectedDoctor = useMemo(
        () => doctorLists.find((d) => d._id === form.doctorId) || null,
        [doctorLists, form.doctorId]
    );

    const timeSlots = useMemo(() => {
        if (selectedDoctor?.availableSlots?.length) {
            return selectedDoctor.availableSlots;
        }
        return DEFAULT_SLOTS;
    }, [selectedDoctor]);

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            if (isEditingExisting) {
                await updateAppointment(details._id, {
                    date: form.date,
                    timeSlot: form.timeSlot,
                    notes: form.notes || undefined,
                });
            } else {
                await makeAppointment({
                    doctorId: form.doctorId,
                    date: form.date,
                    timeSlot: form.timeSlot,
                    notes: form.notes || undefined,
                });
            }
            navigate('/myappointment');
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to save appointment.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <Header />
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">
                    {isEditingExisting ? 'Reschedule Appointment' : 'Book Appointment'}
                </h2>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Doctor *</label>
                        <select
                            name="doctorId"
                            value={form.doctorId}
                            onChange={handleChange}
                            disabled={isEditingExisting || loadingDoctors}
                            required
                            className="w-full border p-2 rounded disabled:bg-gray-100"
                        >
                            <option value="">
                                {loadingDoctors ? 'Loading doctors...' : 'Select Doctor'}
                            </option>
                            {doctorLists.map((doc) => (
                                <option key={doc._id} value={doc._id}>
                                    {doc.fullName} ({doc.specialization})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Date *</label>
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                            min={new Date().toISOString().split('T')[0]}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Time Slot *</label>
                        <select
                            name="timeSlot"
                            value={form.timeSlot}
                            onChange={handleChange}
                            required
                            className="w-full border p-2 rounded"
                        >
                            <option value="">Select Time Slot</option>
                            {timeSlots.map((slot) => (
                                <option key={slot} value={slot}>
                                    {slot}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Notes (optional)</label>
                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            rows={2}
                            maxLength={500}
                            className="w-full border p-2 rounded"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {submitting
                            ? 'Saving...'
                            : isEditingExisting
                            ? 'Confirm Reschedule'
                            : 'Book Appointment'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AppointmentForm;
