import React from 'react';
import { getDoctorLists, getUserList } from '../axios/service';
import Header from './Header';

function Dashboard() {
    const [users, setUsers] = React.useState([]);
    const [doctors, setDoctors] = React.useState([]);

    async function getList() {
        try {
            const doctorList = await getDoctorLists();
            if (doctorList.length <= 0) throw new Error("List is not found of doctor");

            const userList = await getUserList();
            if (userList.length <= 0) throw new Error("List is not found of user");

            setUsers(userList.data);
            setDoctors(doctorList.data);
        } catch (error) {
            console.log('error:', error);
        }
    }

    React.useEffect(() => {
        getList();
    }, []);

    return (
        <div className="p-6 space-y-8">
            <Header/>
            <div>
                <h2 className="text-2xl font-bold mb-4">Users</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {users.map((user) => (
                        <div key={user._id} className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
                            <img src={user.avatar} alt="avatar" className="w-16 h-16 rounded-full object-cover" />
                            <div>
                                <p className="font-semibold text-lg">{user.fullName}</p>
                                <p className="text-sm text-gray-600">Age: {user.age}</p>
                                <p className="text-sm text-gray-600">Profession: {user.profession}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Doctors Section */}
            <div>
                <h2 className="text-2xl font-bold mb-4">Doctors</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {doctors.map((user) => (
                        <div key={user._id} className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
                            <img src={user.avatar} alt="avatar" className="w-16 h-16 rounded-full object-cover" />
                            <div>
                                <p className="font-semibold text-lg">{user.fullName}</p>
                                <p className="text-sm text-gray-600">Age: {user.age}</p>
                                <p className="text-sm text-gray-600">Profession: {user.profession}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
