import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Logout from "./Logout";

function Header() {
    const authStatus = useSelector((state) => state.auth.status);
    const user = useSelector((state) => state.auth.data);
    const role = user?.profession;

    const navLinks = [
        { name: "Home", slug: "/", show: true },
        { name: "Login", slug: "/login", show: !authStatus },
        { name: "Register", slug: "/register", show: !authStatus },
    ];

    const patientLinks = [
        { name: "Our Doctors", slug: "/doctor" },
        { name: "Book Appointment", slug: "/appointment", parent: "Appointment" },
        { name: "My Appointment", slug: "/myappointment", parent: "Appointment" },
        { name: "Profile", slug: "/profile" },
        { name: "Prescription", slug: "/prescriptionByDoctor" },
    ];

    const doctorLinks = [
        { name: "My Appointment", slug: "/myappointment", parent: "Appointment" },
        { name: "Profile", slug: "/profile" },
        { name: "Prescription", slug: "/prescription" },
    ];

    const adminLinks = [
        { name: "Dashboard", slug: "/dashboard" },
        { name: "Profile", slug: "/profile" },
        { name: "Appointments", slug: "/myappointment", parent: "Appointment" },
    ];

    const professionLinks =
        role === "Patient"
            ? patientLinks
            : role === "Doctor"
                ? doctorLinks
                : role === "Admin"
                    ? adminLinks
                    : [];

    const appointmentLinks = professionLinks.filter((link) => link.parent === "Appointment");
    const otherLinks = professionLinks.filter((link) => !link.parent);

    return (
        <header className="bg-white shadow-md py-3">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <span className="relative group">
                    <h2 className="text-2xl font-bold text-blue-600">CareCure</h2>
                    <span className="absolute left-3 px-2 mt-2 w-20 bg-white rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform translate-y-2 transition-all duration-200 z-50" >Namaste!</span>
                </span>

                {/* Navigation */}
                <nav>
                    <ul className="flex items-center gap-6 text-gray-700 font-medium">
                        {/* Public Links */}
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

                        {/* Appointment Dropdown */}
                        {authStatus && appointmentLinks.length > 0 && (
                            <li className="relative group">
                                <button className="hover:text-blue-600 transition-colors duration-200">
                                    Appointment
                                </button>
                                <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform translate-y-2 transition-all duration-200 z-50">
                                    {appointmentLinks.map(({ name, slug }) => (
                                        <Link
                                            key={name}
                                            to={slug}
                                            className="block px-2 py-2 hover:bg-gray-100 transition-colors duration-150"
                                        >
                                            {name}
                                        </Link>
                                    ))}
                                </div>
                            </li>
                        )}

                        {/* Other Authenticated Links */}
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

                        {/* Logout */}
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
