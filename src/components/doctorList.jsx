import React, { useEffect, useState } from 'react';
import { getDoctorLists } from '../axios/service';
import Header from './Header';

function DoctorList() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        getDoctorLists()
            .then((data) => {
                if (active) setDoctors(Array.isArray(data) ? data : []);
            })
            .catch((err) => {
                if (active) {
                    setError(err?.response?.data?.message || 'Failed to load doctor list.');
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    return (
        <div>
            <Header />
            <div className="min-h-screen bg-gray-100 p-4">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Doctor List</h2>

                {error && (
                    <div className="max-w-lg mx-auto mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                        {error}
                    </div>
                )}

                {loading ? (
                    <p className="text-center text-gray-600">Loading doctors...</p>
                ) : doctors.length === 0 ? (
                    <p className="text-center text-gray-600">No doctors found</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {doctors.map((doc) => (
                            <div
                                key={doc._id}
                                className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition duration-300"
                            >
                                <h3 className="text-lg font-semibold text-blue-800 mb-2">
                                    {doc.fullName}
                                </h3>
                                <p className="text-md text-gray-600">
                                    Specialization:{' '}
                                    <span className="text-gray-800">{doc.specialization}</span>
                                </p>
                                {doc.city && (
                                    <p className="text-sm text-gray-500 mt-1">City: {doc.city}</p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default DoctorList;
