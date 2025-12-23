import React from 'react'
import { useSelector } from 'react-redux'
import Header from './Header'

function Profile() {
    const user = useSelector(state => state.auth.data)

    if (!user) {
        return (
            <div className="text-center mt-10 text-red-500">
                User data not available.
            </div>
        )
    }
    return (
        <>
            <div>
                <Header />
            </div>
            <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6 text-center">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">User Profile</h2>
                {user.profession != 'Admin' && user.avatar ? <p>
                    <img src={user?.avatar || ''} alt="profile pic" />
                </p>
                    :
                    <p>
                        Profile pic is not uploaded
                    </p>
                }
                <p className="text-lg text-gray-700 mb-2">
                    <span className="font-semibold">Name:</span> {user?.fullName}
                </p>
                <p className="text-lg text-gray-700 mb-2">
                    <span className="font-semibold">Email:</span> {user?.email}
                </p>
                <p className="text-lg text-gray-700">
                    <span className="font-semibold">Role:</span> {user?.profession}
                </p>
                <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Edit Profile
                </button>
            </div>
        </>
    )
}

export default Profile
