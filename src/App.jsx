import './App.css'
import React from 'react'
import Register from './components/Register'
import Login from './components/Login'
import Home from './components/Home'
import DoctorList from './components/doctorList'
import Appointment from './components/AppointmentForm'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import { getUserDetails } from './axios/service'
import { useDispatch } from 'react-redux'
// import { login, logout } from './store/authSlice'
import ShowAppointment from './components/ShowAppointment'
import Profile from './components/Profile'
import AdminRegister from './components/AdminRegister'
import Dashboard from './components/Dashboard'
import AppointmentForm from './components/AppointmentForm'
import MedForPatient from './components/MedForPatient'
import Prescription from './components/Prescription'

function App() {
  // const dispatch = useDispatch()
  // const [loading, setLoading] = React.useState(true)

  // React.useEffect(() => {
  //   getUserDetails()
  //     .then((userData) => {
  //       if (userData) {
  //         dispatch(login({ userData }))
  //       } else {
  //         dispatch(logout())
  //       }
  //     })
  //     .finally(() => setLoading(false))
  // }, [])

  const router = createBrowserRouter([
    {
      path: '/',
      children: [
        {
          path: '',
          element: <Home />
        },
        {
          path: 'login/',
          element: <Login />
        },
        {
          path: 'register/',
          element: <Register />
        },
        {
          path: 'appointment/',
          element: <AppointmentForm />,
        },
        {
          path: '/myappointment',
          element: < ShowAppointment />
        },
        {
          path: '/prescription',
          element: < MedForPatient />
        }, {
          path: '/prescriptionByDoctor',
          element: < Prescription />
        },
        {
          path: 'doctor',
          element: <DoctorList />
        },
        {
          path: 'profile',
          element: <Profile />
        },
        {
          path: '/admin',
          element: <AdminRegister />
        },
        {
          path: 'dashboard',
          element: <Dashboard />
        },
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App

/* <Routes>
        <Route path='/' element={<Home />}>
          <Route path='/home' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/doctor' element={<DoctorList />} />
          <Route path='/appointment' element={<Appointment />} />
          <Route />
      </Routes>
    </> */