import React, { useCallback, useEffect, useState } from 'react';
import jsPDF from 'jspdf';
import { getPresciption } from '../axios/medcine';
import { useSelector } from 'react-redux';
import Header from './Header';

function Prescription() {
    const [prescription, setPrescription] = useState([]);
    const user = useSelector(state => state.auth.data);
    
    const prescriptionDetails = useCallback(async () => {
        try {
            const data = await getPresciption(user.fullName);
            if (!data) {
                console.log('Prescription is not found');
                return [];
            }
            console.log('Prescription data:', data); // Debug log
            return data;
        } catch (error) {
            console.error('Error fetching prescription:', error);
            return [];
        }
    }, [user]);
    
    const generateAppointmentPDF = (prescript) => {
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text("Prescription Details", 20, 20);
        doc.setFontSize(12);
        doc.text(`Doctor: ${prescript.doctor?.fullName || prescript.doctor}`, 20, 40);
        doc.text(`Patient: ${prescript.patient?.fullName || prescript.patient}`, 20, 50);
        // Fixed: Use 'medicines' (plural) instead of 'medicine'
        doc.text(`Medicines: ${Array.isArray(prescript.medicines) ? prescript.medicines.join(", ") : prescript.medicines}`, 20, 60);
        doc.save(`prescription_${prescript.patient?.fullName || prescript.patient || "patient"}.pdf`);
    };
    
    useEffect(() => {
        const fetchPrescription = async () => {
            const prescript = await prescriptionDetails();
            setPrescription(prescript);
        };
        fetchPrescription();
    }, [prescriptionDetails]);
    
    return (
        <>
            <div><Header /></div>
            <div className="max-w-2xl mx-auto p-4">
                <h2 className="text-xl font-bold mb-4">Prescriptions</h2>
                {prescription.length === 0 ? (
                    <p>No prescriptions found.</p>
                ) : (
                    <ul className="space-y-4">
                        {prescription.map((prescript) => (
                            <li key={prescript._id} className="border p-4 rounded shadow">
                                <p><strong>Doctor:</strong> {prescript.doctor?.fullName || prescript.doctor}</p>
                                <p><strong>Patient:</strong> {prescript.patient?.fullName || prescript.patient}</p>
                                {/* Fixed: Use 'medicines' (plural) instead of 'medicine' */}
                                <p><strong>Medicines:</strong> {Array.isArray(prescript.medicines) ? prescript.medicines.join(', ') : prescript.medicines}</p>
                                <button
                                    onClick={() => generateAppointmentPDF(prescript)}
                                    className="mt-2 px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                                >
                                    Download as PDF
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
}

export default Prescription;