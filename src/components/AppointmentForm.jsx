import React, { useState, useEffect, useCallback } from 'react';
import { makeAppointment, updateAppointment } from '../axios/appointment';
import { getDoctorLists } from '../axios/service';
import Header from './Header';
import { useLocation, useNavigate } from 'react-router-dom';

function AppointmentForm() {
    const location = useLocation();
    const navigate = useNavigate();
    const details = location.state || {};

    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toISOString().split("T")[0];
    };

    const [form, setForm] = useState({
        doctor: details?.doctor || '',
        date: details?.date ? formatDate(details.date) : '',
        status: details?.status || 'pending',
        timeSlot: details?.timeSlot || '',
    });

    const [edit, setEdit] = useState(details && Object.keys(details).length > 0 ? false : true);
    const [doctorLists, setDoctorLists] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await getDoctorLists();
                setDoctorLists(res.data);
            } catch (err) {
                console.error("Failed to load doctor list", err);
            }
        };
        fetchDoctors();
    }, []);

    const timeSlots = [
        { label: '09:00 AM', value: '09:00' },
        { label: '09:30 AM', value: '09:30' },
        { label: '10:00 AM', value: '10:00' },
        { label: '02:00 PM', value: '14:00' },
    ];

    const handleChange = useCallback((e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        let yourAppointment;
        if (details && details._id) {
            yourAppointment = await updateAppointment({ ...form, _id: details._id });
        } else {
            yourAppointment = await makeAppointment(form);
        }

        if (yourAppointment) {
            console.log('Appointment saved successfully');
            navigate('/');
        } else {
            console.error('Failed to save appointment');
        }
    };

    return (
        <div>
            <Header />
            {details && !edit ? (
                <div className="max-w-md mx-auto my-10 p-6 bg-white rounded-2xl shadow-lg space-y-8">
                    <h2 className="text-xl font-semibold text-center text-gray-800">Appointment Details</h2>

                    <div className="text-gray-700 space-y-2">
                        <p><span className="font-medium">Patient Name:</span> {details.patientName || 'N/A'}</p>
                        <p><span className="font-medium">Date:</span> {form.date}</p>
                        <p><span className="font-medium">Doctor:</span> {form.doctor}</p>
                        <p><span className="font-medium">Status:</span> {form.status}</p>
                        <p><span className="font-medium">Time Slot:</span> {form.timeSlot}</p>
                    </div>

                    <button
                        onClick={() => setEdit(true)}
                        className="w-full py-2 mt-2 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition"
                    >
                        Edit Appointment
                    </button>
                </div>

            ) : (
                <div className="max-w-md mx-auto p-4">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                            min={new Date().toISOString().split("T")[0]}
                        />

                        <select
                            name="doctor"
                            value={form.doctor}
                            onChange={handleChange}
                            required
                            className="w-full border p-2 rounded"
                        >
                            <option value="">Select Doctor</option>
                            {doctorLists.map((doc) => (
                                <option key={doc.fullName} value={doc.fullName}>
                                    {doc.fullName}
                                </option>
                            ))}
                        </select>

                        <select
                            name="timeSlot"
                            value={form.timeSlot}
                            onChange={handleChange}
                            required
                            className="w-full border p-2 rounded"
                        >
                            <option value="">Select Time Slot</option>
                            {timeSlots.map((time) => (
                                <option key={time.value} value={time.value} >
                                    {time.label}
                                </option>
                            ))}
                        </select>

                        <input
                            type="text"
                            name="status"
                            value={form.status}
                            readOnly
                            className="w-full border p-2 rounded bg-gray-100"
                        />

                        <div className='flex flex-row gap-48'>
                            <button
                                type="submit"
                                className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                                disabled={!form.doctor || !form.date || !form.timeSlot}
                            >
                                {details && details._id ? 'Update' : 'Book'} Appointment
                            </button>
                            <button
                                type="submit"
                                className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                                onClick={() => setEdit(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

export default AppointmentForm;
