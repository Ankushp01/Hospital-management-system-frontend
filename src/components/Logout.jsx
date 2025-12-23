import React from 'react'
import { logoutUser } from '../axios/service'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import { useNavigate } from 'react-router-dom'

function Logout() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    // const user = useSelector(state => state.auth.data)

    const handleIt = async () => {
        try {
            const lgout = await logoutUser()
            if (lgout) {
                dispatch(logout())
                navigate('/')
            }
        } catch (error) {
            console.log("error:", error);
        }
    }
    return (
        <button onClick={handleIt} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl">
            Logout
        </button>
    )
}

export default Logout
