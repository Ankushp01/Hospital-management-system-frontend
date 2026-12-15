import React, { useEffect, useState } from 'react';
import jsPDF from 'jspdf';
import { getPresciption } from '../axios/medcine';
import { useSelector } from 'react-redux';
import Header from './Header';

function Prescription() {
    const [prescriptions, setPrescriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const user = useSelector((state) => state.auth.data);

    useEffect(() => {
        if (!user?._id) return;
        let active = true;
        setLoading(true);
        setError('');

        getPresciption()
            .then((data) => {
                if (active) setPrescriptions(Array.isArray(data) ? data : []);
            })
            .catch((err) => {
                if (active) {
                    setError(err?.response?.data?.message || 'Failed to load prescriptions.');
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [user?._id]);

    const generateAppointmentPDF = (prescript) => {
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text('Prescription Details', 20, 20);
        doc.setFontSize(12);
        doc.text(`Doctor: ${prescript.doctor?.fullName || 'N/A'}`, 20, 40);
        doc.text(`Patient: ${prescript.patient?.fullName || 'N/A'}`, 20, 50);
        doc.text(
            `Medicines: ${
                Array.isArray(prescript.medicines)
                    ? prescript.medicines.join(', ')
                    : prescript.medicines
            }`,
            20,
            60
        );
        doc.save(`prescription_${prescript.patient?.fullName || 'patient'}.pdf`);
    };

    return (
        <>
            <Header />
            <div className="max-w-2xl mx-auto p-4">
                <h2 className="text-xl font-bold mb-4">Prescriptions</h2>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                        {error}
                    </div>
                )}

                {loading ? (
                    <p className="text-gray-600">Loading prescriptions...</p>
                ) : prescriptions.length === 0 ? (
                    <p className="text-gray-600">No prescriptions found.</p>
                ) : (
                    <ul className="space-y-4">
                        {prescriptions.map((prescript) => (
                            <li key={prescript._id} className="border p-4 rounded shadow bg-white">
                                <p>
                                    <strong>Doctor:</strong> {prescript.doctor?.fullName || 'N/A'}
                                </p>
                                <p>
                                    <strong>Patient:</strong> {prescript.patient?.fullName || 'N/A'}
                                </p>
                                <p>
                                    <strong>Medicines:</strong>{' '}
                                    {Array.isArray(prescript.medicines)
                                        ? prescript.medicines.join(', ')
                                        : prescript.medicines}
                                </p>
                                {prescript.notes && (
                                    <p className="text-sm text-gray-600 mt-1">
                                        <strong>Notes:</strong> {prescript.notes}
                                    </p>
                                )}
                                <button
                                    onClick={() => generateAppointmentPDF(prescript)}
                                    className="mt-2 px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                                >
                                    Download as PDF
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}

export default Prescription;
