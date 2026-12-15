import { api, setInMemoryAccessToken } from './axios';

export const loginUser = async (data) => {
    const res = await api.post('/auth/login', data);
    const sessionData = res.data?.data;
    if (sessionData?.accessToken) {
        setInMemoryAccessToken(sessionData.accessToken);
    }
    return sessionData;
};

export const registerUser = async (data) => {
    const formData = new FormData();
    const allowedFields = ['fullName', 'email', 'password', 'age', 'gender'];

    for (const key of allowedFields) {
        if (data[key] !== undefined && data[key] !== '') {
            formData.append(key, data[key]);
        }
    }

    if (data.avatar) {
        formData.append('avatar', data.avatar);
    }

    const res = await api.post('/auth/register', formData);
    const sessionData = res.data?.data;
    if (sessionData?.accessToken) {
        setInMemoryAccessToken(sessionData.accessToken);
    }
    return sessionData;
};

export const refreshSession = async () => {
    const res = await api.post('/auth/refresh');
    const sessionData = res.data?.data;
    if (sessionData?.accessToken) {
        setInMemoryAccessToken(sessionData.accessToken);
    }
    return sessionData;
};

export const logoutUser = async () => {
    try {
        const res = await api.post('/auth/logout');
        return res.data;
    } finally {
        setInMemoryAccessToken(null);
    }
};

export const createUserByAdmin = async (data) => {
    const res = await api.post('/user', data);
    return res.data?.data;
};

export const updateUser = async (data) => {
    const res = await api.patch('/user/update', data);
    return res.data?.data;
};

export const getUserDetails = async () => {
    const res = await api.get('/user/me');
    return res.data?.data;
};

export const getUserList = async (params = {}) => {
    const res = await api.get('/user', { params });
    return res.data?.data;
};

export const getDoctorLists = async (params = {}) => {
    const res = await api.get('/doctor', { params });
    return res.data?.data || [];
};

export const getPatients = async (params = {}) => {
    const res = await api.get('/patient', { params });
    return res.data?.data;
};
