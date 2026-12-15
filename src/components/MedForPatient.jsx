import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { makePresciption } from '../axios/medcine';
import { getPatients } from '../axios/service';
import Header from './Header';

const MEDICINES = [
    'Paracetamol',
    'Ibuprofen',
    'Aspirin',
    'Cetirizine',
    'Levocetirizine',
    'Azithromycin',
    'Amoxicillin',
    'Cefixime',
    'Metronidazole',
    'Pantoprazole',
    'Omeprazole',
    'Ondansetron',
    'ORS (Oral Rehydration Salts)',
    'Montelukast',
];

function MedForPatient() {
    const user = useSelector((state) => state.auth.data);
    const [patients, setPatients] = useState([]);
    const [patientId, setPatientId] = useState('');
    const [selectedMedicines, setSelectedMedicines] = useState([]);
    const [notes, setNotes] = useState('');
    const [message, setMessage] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        let active = true;
        getPatients()
            .then((res) => {
                if (active) setPatients(res?.items || []);
            })
            .catch(() => {
                if (active) {
                    setMessage({ type: 'error', text: 'Failed to load assigned patients.' });
                }
            });
        return () => {
            active = false;
        };
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        setSubmitting(true);

        try {
            await makePresciption({
                patientId,
                medicines: selectedMedicines,
                notes: notes || undefined,
            });
            setMessage({ type: 'success', text: 'Prescription created successfully.' });
            setPatientId('');
            setSelectedMedicines([]);
            setNotes('');
        } catch (error) {
            setMessage({
                type: 'error',
                text: error?.response?.data?.message || 'Failed to create prescription.',
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <Header />
            <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded">
                <h2 className="text-2xl font-semibold mb-4 text-center">Issue Prescription</h2>

                {message && (
                    <div
                        className={`mb-4 p-3 rounded text-sm ${
                            message.type === 'success'
                                ? 'bg-green-50 border border-green-200 text-green-700'
                                : 'bg-red-50 border border-red-200 text-red-700'
                        }`}
                    >
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Doctor:</label>
                        <input
                            type="text"
                            value={user?.fullName || ''}
                            disabled
                            className="w-full p-2 border rounded bg-gray-100"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Patient *</label>
                        <select
                            value={patientId}
                            onChange={(e) => setPatientId(e.target.value)}
                            className="w-full p-2 border rounded"
                            required
                        >
                            <option value="">Select Patient (with appointment)</option>
                            {patients.map((p) => (
                                <option key={p._id} value={p._id}>
                                    {p.fullName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Medicines *</label>
                        <select
                            multiple
                            value={selectedMedicines}
                            onChange={(e) =>
                                setSelectedMedicines(
                                    Array.from(e.target.selectedOptions, (opt) => opt.value)
                                )
                            }
                            className="w-full p-2 border rounded h-40"
                            required
                        >
                            {MEDICINES.map((med) => (
                                <option key={med} value={med}>
                                    {med}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Notes</label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            rows={2}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {submitting ? 'Creating...' : 'Create Prescription'}
                    </button>
                </form>
            </div>
        </>
    );
}

export default MedForPatient;
