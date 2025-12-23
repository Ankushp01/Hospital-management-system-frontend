import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { loginUser } from '../axios/service';
import { login } from '../store/authSlice'; // make sure this exists
import Header from './Header'

function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authStatus = useSelector(state => state.auth.status);

  const handleLogin = async (data) => {
    try {
      const res = await loginUser(data);
      if (!res) return alert("Invalid credentials");

      // const role = user.profession;
      // const user = {}

      dispatch(login(res));
      navigate('/');

    } catch (err) {
      console.error(err);
      alert("Login failed!");
      throw err;
    }
  };

  return (
    <div>
      <Header />
      <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
        {authStatus ? (
          <p>User is already logged in</p>
        ) : (
          <form onSubmit={handleSubmit(handleLogin)}>
            <div className="mb-4">
              <label>Email</label>
              <input
                type="text"
                {...register('email', { required: "Email is required" })}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="mb-4">
              <label>Password</label>
              <input
                type="password"
                {...register('password', { required: "Password is required" })}
                className="w-full p-2 border rounded"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white w-full p-2 rounded"
            >
              Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
