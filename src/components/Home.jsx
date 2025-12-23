import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header.jsx';
import doctor from '../assets/doctor.jpg';
// import doctor2 from '../assets/doctor2.jpeg';
import bg from '../assets/doctorgroup.jpeg'

function Home() {
    const navigate = useNavigate();
    const [email, setEmail] = React.useState('');

    return (
        <div className="min-h-screen bg-white text-gray-800">
            <Header />
            {/* Hero Section */}
            <section className="flex items-center justify-center min-h-screen px-6 md:px-16 bg-white">
                <div className="flex flex-col items-center space-y-10 max-w-5xl w-full text-center">
                    {/* Quote Image with Overlay */}
                    <div className="relative w-full max-w-4xl h-64 md:h-80 rounded-xl overflow-hidden shadow-xl">
                        <img src={bg} alt="Group of Doctors" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent flex flex-col items-center justify-end p-6">
                            <h1 className="text-white text-xl md:text-2xl font-semibold leading-snug">
                                "He who has health has hope, and he who has hope has everything."
                            </h1>
                            <p className="text-sm text-gray-200 italic mt-1">
                                ~ Arabian Pharaoh Proverb
                            </p>
                        </div>
                    </div>

                    {/* Doctor Info */}
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <img
                            src={doctor}
                            alt="Doctor"
                            className="w-32 h-32 object-cover rounded-full shadow-md"
                        />
                        <p className="text-gray-600 text-base lg:text-left max-w-lg">
                            Book offline appointments with our specialized doctors. All professionals are government-certified and committed to your well-being.
                        </p>
                    </div>

                    {/* Mission Statement */}
                    <p className="text-lg text-gray-700">
                        At <span className="font-semibold text-blue-600">CareCure Hospital</span>, we blend technology with compassion to deliver personalized, high-quality healthcare for everyone.
                    </p>

                    <p className="text-sm text-gray-600">
                        ✅ 24x7 Emergency Services &nbsp;&nbsp;|&nbsp;&nbsp; ✅ Advanced Diagnostic Labs &nbsp;&nbsp;|&nbsp;&nbsp; ✅ Trusted by 10,000+ Families
                    </p>

                    {/* CTA Form */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xl justify-center">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
                        />
                        <button
                            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-medium"
                            onClick={() => {
                                if (!email.trim()) return;
                                navigate(`/register?email=${encodeURIComponent(email)}`);
                            }}
                        >
                            Register
                        </button>
                    </div>
                </div>
            </section>


            {/* Services Section */}
            <section className="bg-gray-50 py-12 px-6 md:px-16">
                <h2 className="text-3xl font-semibold text-blue-700 mb-8 text-center">Our Services</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-xl font-bold text-blue-600 mb-2">General Consultation</h3>
                        <p className="text-gray-600">Our experienced physicians provide routine checkups and comprehensive health evaluations.</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-xl font-bold text-blue-600 mb-2">Emergency Care</h3>
                        <p className="text-gray-600">24/7 emergency response team equipped with the latest medical technology to save lives.</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-xl font-bold text-blue-600 mb-2">Diagnostics & Labs</h3>
                        <p className="text-gray-600">Fast and reliable lab testing, X-rays, and imaging to ensure accurate diagnoses.</p>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="bg-white py-12 px-6 md:px-16">
                <h2 className="text-3xl font-semibold text-blue-700 mb-8 text-center">What Our Patients Say</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-blue-50 p-6 rounded-lg shadow">
                        <p className="text-gray-700 mb-2">"The doctors were so kind and professional. I felt safe and cared for throughout my treatment."</p>
                        <p className="text-blue-600 font-semibold">– Rohan Mehta, Mumbai</p>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-lg shadow">
                        <p className="text-gray-700 mb-2">"Emergency services responded in just 10 minutes. This hospital saved my life."</p>
                        <p className="text-blue-600 font-semibold">– Neha Sharma, Pune</p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-blue-600 py-12 text-white text-center px-4">
                <h2 className="text-3xl font-bold mb-4">Your Health, Our Priority</h2>
                <p className="mb-6">Join thousands of happy patients. Register today and take the first step towards better healthcare.</p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-xl mx-auto">
                    <input
                        type="text"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="px-4 py-2 rounded-md w-full sm:w-auto text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-300"
                    />
                    <button
                        className="bg-white text-blue-600 px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition"
                        onClick={() => {
                            if (!email.trim()) return;
                            navigate(`/register?email=${encodeURIComponent(email)}`);
                        }}
                    >
                        Register Now
                    </button>
                </div>
            </section>

        </div>
    );
}

export default Home;
