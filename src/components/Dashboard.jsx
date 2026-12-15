import React, { useEffect, useState } from 'react';
import { getDoctorLists, getUserList } from '../axios/service';
import Header from './Header';

function Dashboard() {
    const [users, setUsers] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        Promise.all([getDoctorLists(), getUserList()])
            .then(([doctorList, userPage]) => {
                if (!active) return;
                setDoctors(Array.isArray(doctorList) ? doctorList : []);
                setUsers(userPage?.items || []);
            })
            .catch((err) => {
                if (active) {
                    setError(err?.response?.data?.message || 'Failed to load dashboard data.');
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
            <div className="p-6 max-w-6xl mx-auto space-y-8">
                {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                        {error}
                    </div>
                )}

                {loading ? (
                    <p className="text-gray-600">Loading dashboard...</p>
                ) : (
                    <>
                        <div>
                            <h2 className="text-2xl font-bold mb-4">Users ({users.length})</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {users.map((user) => (
                                    <div
                                        key={user._id}
                                        className="bg-white shadow rounded-xl p-4 flex items-center gap-4"
                                    >
                                        <div>
                                            <p className="font-semibold text-lg">{user.fullName}</p>
                                            <p className="text-sm text-gray-600">{user.email}</p>
                                            <p className="text-sm text-blue-600">
                                                Role: {user.profession}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold mb-4">Doctors ({doctors.length})</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {doctors.map((doc) => (
                                    <div
                                        key={doc._id}
                                        className="bg-white shadow rounded-xl p-4 flex items-center gap-4"
                                    >
                                        <div>
                                            <p className="font-semibold text-lg">{doc.fullName}</p>
                                            <p className="text-sm text-gray-600">
                                                Specialization: {doc.specialization}
                                            </p>
                                            {doc.city && (
                                                <p className="text-sm text-gray-500">
                                                    City: {doc.city}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
