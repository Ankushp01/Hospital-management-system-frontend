import { api } from "./axios";

const loginUser = async (data) => {
  try {
    console.log('🚀 Making login request to:', api.defaults.baseURL + '/auth/login');
    console.log('📦 Sending data:', data);

    const res = await api.post('/auth/login', data);
    console.log('✅ Login success:', res.data);
    return res.data;
  } catch (error) {
    console.error('❌ Login request failed:', error);
    console.error('❌ Error response:', error.response?.data);
    console.error('❌ Request URL:', error.config?.url);
    throw error;
  }
};

const registerUser = async (data) => {
  try {
    const formData = new FormData();

    // Append all text fields
    for (let key in data) {
      if (key !== 'avatar') {
        formData.append(key, data[key]);
      }
    }

    // Append avatar (file)
    if (data.avatar) {
      formData.append('avatar', data.avatar);
    }

    const res = await api.post('/auth/register', formData, {
      // headers: {
      //   'Content-Type': 'multipart/form-data',
      // },
    });

    return res.data;
  } catch (error) {
    if (error.response?.data?.message === "User already exists") {
      alert("Email already registered. Try logging in.");
    } else {
      alert("Something went wrong.");
    }
  }
};

const registerAdmin = async (data) => {
  try {
    const res = await api.post('/auth/register/admin', data);

    if (!res) {
      console.log(res,'Registering admin went wrong');     
    }

    return res.data;
  } catch (error) {
    if (error.response?.data?.message === "User already exists") {
      alert("Email already registered. Try logging in.");
    } else {
      alert("Something went wrong.");
    }
  }
};

const logoutUser = async () => {
  try {
    const res = await api.post('/auth/logout');
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const updateUser = async (data) => {
  try {
    const res = await api.patch('/user/update', data);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const getUserDetails = async () => {
  try {
    const res = await api.get('/user/me');
    return res.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const getUserList = async () => {
  try {
    const res = await api('/user')

    if (!res) {
      throw new Error("list is not found");
    }

    return res.data
  } catch (error) {
    console.log("error:", error);
  }
}

const getDoctorLists = async () => {
  try {
    const { data } = await api.get('/doctor');
    return data;
  } catch (error) {
    console.error("Error fetching doctor list:", error?.response?.data?.message || error.message);
    throw error;
  }
};

export { loginUser, registerUser, registerAdmin, logoutUser, updateUser, getUserDetails, getDoctorLists, getUserList };
