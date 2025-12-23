import { api } from './axios.js'

const makePresciption = async (data) => {
    try {
        const res = await api.post('/prescription', data)
        return res.data
    } catch (error) {
        console.log('Error', error);
    }
}

const removePresciption = async (data) => {
    try {
        const res = await api.delete('/prescription', data)
        return res
    } catch (error) {
        console.log(error);
    }
}

const getPresciption = async (data) => {
    try {
        const res = await api.get(`/prescription/${data}`)
        console.log(res);
        return res.data
    } catch (error) {
        console.log(error);
    }
}

export { makePresciption, removePresciption, getPresciption }