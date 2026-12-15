import { api } from './axios.js';

export const makePresciption = async (data) => {
    const res = await api.post('/prescription', data);
    return res.data?.data;
};

export const removePresciption = async (id) => {
    const res = await api.delete(`/prescription/${id}`);
    return res.data?.data;
};

export const getPresciption = async (patientId = null) => {
    const url = patientId ? `/prescription/${patientId}` : '/prescription';
    const res = await api.get(url);
    return res.data?.data || [];
};
