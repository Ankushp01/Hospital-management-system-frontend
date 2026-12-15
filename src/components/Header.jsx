import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Logout from './Logout';

function Header() {
    const authStatus = useSelector((state) => state.auth.status);
    const user = useSelector((state) => state.auth.data);
    const role = user?.profession;

    const navLinks = [
        { name: 'Home', slug: '/', show: true },
        { name: 'Doctors', slug: '/doctor', show: true },
        { name: 'Login', slug: '/login', show: !authStatus },
        { name: 'Register', slug: '/register', show: !authStatus },
    ];

    const patientLinks = [
        { name: 'Book Appointment', slug: '/appointment', parent: 'Appointment' },
        { name: 'My Appointments', slug: '/myappointment', parent: 'Appointment' },
        { name: 'My Prescriptions', slug: '/prescription' },
        { name: 'Profile', slug: '/profile' },
    ];

    const doctorLinks = [
        { name: 'Appointments', slug: '/myappointment', parent: 'Appointment' },
        { name: 'Issue Prescription', slug: '/prescriptionByDoctor' },
        { name: 'Prescriptions', slug: '/prescription' },
        { name: 'Profile', slug: '/profile' },
    ];

    const staffLinks = [
        { name: 'Appointments', slug: '/myappointment', parent: 'Appointment' },
        { name: 'Profile', slug: '/profile' },
    ];

    const adminLinks = [
        { name: 'Dashboard', slug: '/dashboard' },
        { name: 'Provision User', slug: '/admin' },
        { name: 'Appointments', slug: '/myappointment', parent: 'Appointment' },
        { name: 'Profile', slug: '/profile' },
    ];

    const roleLinksMap = {
        Patient: patientLinks,
        Doctor: doctorLinks,
        Staff: staffLinks,
        Admin: adminLinks,
    };

    const professionLinks = roleLinksMap[role] || [];
    const appointmentLinks = professionLinks.filter((link) => link.parent === 'Appointment');
    const otherLinks = professionLinks.filter((link) => !link.parent);

    return (
        <header className="bg-white shadow-md py-3">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="relative group">
                    <h2 className="text-2xl font-bold text-blue-600">CareCure</h2>
                </Link>

                <nav>
                    <ul className="flex items-center gap-6 text-gray-700 font-medium">
                        {navLinks.map(({ name, slug, show }) =>
                            show ? (
                                <li key={name}>
                                    <Link
                                        to={slug}
                                        className="hover:text-blue-600 transition-colors duration-200"
                                    >
                                        {name}
                                    </Link>
                                </li>
                            ) : null
                        )}

                        {authStatus && appointmentLinks.length > 0 && (
                            <li className="relative group">
                                <button
                                    type="button"
                                    className="hover:text-blue-600 transition-colors duration-200"
                                >
                                    Appointment
                                </button>
                                <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                                    {appointmentLinks.map(({ name, slug }) => (
                                        <Link
                                            key={name}
                                            to={slug}
                                            className="block px-3 py-2 hover:bg-gray-100 transition-colors duration-150"
                                        >
                                            {name}
                                        </Link>
                                    ))}
                                </div>
                            </li>
                        )}

                        {authStatus &&
                            otherLinks.map(({ name, slug }) => (
                                <li key={name}>
                                    <Link
                                        to={slug}
                                        className="hover:text-blue-600 transition-colors duration-200"
                                    >
                                        {name}
                                    </Link>
                                </li>
                            ))}

                        {authStatus && (
                            <li>
                                <Logout />
                            </li>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;
