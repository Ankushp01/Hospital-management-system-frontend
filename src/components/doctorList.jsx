import React from 'react'
import { getDoctorLists } from '../axios/service'
import Header from './Header';

function DoctorList() {
    const [doctors, setDoctors] = React.useState([])
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await getDoctorLists();
                console.log("Doctor response:", res); // ✅ See what the API actually returns
                setDoctors(res.data);

            } catch (err) {
                console.error("Failed to load doctor list", err);
            } finally {
                setLoading(false);
            }
        }
        fetchDoctors();
    }, []);

    if (loading) return <p>...Loading</p>

    return (
        <div>
            <Header />
            <div className="min-h-screen bg-gray-100 p-4">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Doctor List</h2>

                {doctors.length === 0 ? (
                    <p className="text-center text-gray-600">No doctors found</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {doctors.map(doc => (
                            <div
                                key={doc._id || doc.fullName} // Use _id if available
                                className="bg-white p-6 rounded-2xl shadow hover:shadow-md transition duration-300"
                            >
                                <h3 className="text-lg font-semibold text-blue-800 mb-2">
                                    Name: <span className="text-gray-700">{doc.fullName}</span>
                                </h3>
                                <h3 className="text-md text-gray-600">
                                    Specialization: <span className="text-gray-800">{doc.specialization}</span>
                                </h3>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default DoctorList
