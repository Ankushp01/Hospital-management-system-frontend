import { api } from './axios';

export const makeAppointment = async (data) => {
    const res = await api.post('/appointment', data);
    return res.data?.data;
};

export const updateAppointment = async (appointmentId, data) => {
    const res = await api.patch(`/appointment/${appointmentId}`, data);
    return res.data?.data;
};

export const removeAppointment = async (appointmentId) => {
    const res = await api.delete(`/appointment/${appointmentId}`);
    return res.data?.data;
};

export const getAppointments = async (params = {}) => {
    const res = await api.get('/appointment', { params });
    return res.data?.data || [];
};
