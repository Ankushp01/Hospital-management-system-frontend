import { api } from './axios'

const makeAppointment = async (data) => {
    try {
        // ✅ CORRECT - Pass the entire object as the request body
        const res = await api.post('/appointment', data)
        return res.data
    } catch (error) {
        console.log('makeAppointment error:', error.response?.data || error.message);

        throw error;
    }
}

const updateAppointment = async (appointmentId, data) => {
    try {
        const res = await api.put(`/appointment/${appointmentId}`, data)
        return res.data
    } catch (error) {
        console.log('Update Appointment error:', error);
        throw error;
    }
}

const removeAppointment = async (appointmentId) => {
    try {
        const res = await api.delete(`/appointment/${appointmentId}`)
        return res.data
    } catch (error) {
        console.log('removeAppointment error:', error);
        throw error;
    }
}

const getAppointments = async () => {
    try {
        const res = await api.get('/appointment')
        return res.data
    } catch (error) {
        console.log('getAppointments error:', error);
        throw error;
    }
}

export { makeAppointment, updateAppointment, removeAppointment, getAppointments }