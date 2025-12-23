import React, { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';
import { makePresciption } from '../axios/medcine';
import Header from './Header';

function MedForPatient() {
    const user = useSelector(state => state.auth.data);

    const [prescription, setPrescription] = useState({
        doctorName: user?.fullName || '',
        patientName: '',
        medicines: [],
    });

    const [message, setMessage] = useState(null);

    const medicines = [
        'Paracetamol', 'Ibuprofen', 'Aspirin', 'Cetirizine', 'Levocetirizine', 'Chlorpheniramine',
        'Phenylephrine', 'Dextromethorphan', 'Ambroxol', 'Azithromycin', 'Amoxicillin',
        'Cefixime', 'Metronidazole', 'Doxycycline', 'Ranitidine', 'Pantoprazole', 'Omeprazole',
        'Domperidone', 'Ondansetron', 'ORS (Oral Rehydration Salts)', 'Loperamide', 'Digene',
        'Montelukast', 'Betadine', 'Calamine lotion', 'Diclofenac', 'Naproxen',
        'Mefenamic acid', 'Acyclovir', 'Hydroxyzine'
    ];

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;

        if (name === "medicines") {
            setPrescription(prev => ({
                ...prev,
                medicines: Array.from(e.target.selectedOptions, option => option.value)
            }));
        } else {
            setPrescription(prev => ({ ...prev, [name]: value }));
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Debug: Log what we're sending
        console.log('Sending prescription data:', prescription);
        
        try {
            const result = await makePresciption(prescription);
            console.log('Backend response:', result);
            
            if (result) {
                setMessage({ type: 'success', text: 'Prescription successfully created.' });
                setPrescription({
                    doctorName: user?.fullName || '',
                    patientName: '',
                    medicines: [],
                });
            } else {
                setMessage({ type: 'error', text: 'Failed to create prescription.' });
            }
        } catch (error) {
            console.error('Error creating prescription:', error);
            setMessage({ type: 'error', text: 'Failed to create prescription.' });
        }
    };

    return (
        <>
            <div>
                <Header />
            </div>
            <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded">
                <h2 className="text-2xl font-semibold mb-4 text-center">Prescription Form</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Doctor Name:</label>
                        <input
                            name="doctorName"
                            type="text"
                            value={prescription.doctorName}
                            disabled
                            className="w-full p-2 border rounded bg-gray-100"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Patient's Name:</label>
                        <input
                            type="text"
                            name="patientName"
                            value={prescription.patientName}
                            onChange={handleChange}
                            className="w-full p-2 border rounded"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Medicines:</label>
                        <select
                            name="medicines"
                            id="med"
                            multiple
                            onChange={handleChange}
                            className="w-full p-2 border rounded h-40"
                            value={prescription.medicines}
                            required
                        >
                            {medicines.map((med) => (
                                <option key={med} value={med}>
                                    {med}
                                </option>
                            ))}
                        </select>
                        <p className="text-sm text-gray-500 mt-1">Hold Ctrl (or Cmd) to select multiple</p>
                        {prescription.medicines.length > 0 && (
                            <div className="mt-2 p-2 bg-blue-50 rounded">
                                <p className="text-sm text-blue-700">Selected: {prescription.medicines.join(', ')}</p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-200 disabled:bg-gray-400"
                        disabled={!prescription.patientName || prescription.medicines.length === 0}
                    >
                        Submit Prescription
                    </button>
                </div>

                {message && (
                    <div className={`mt-4 p-2 text-center rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message.text}
                    </div>
                )}
            </div>
        </>
    );
}

export default MedForPatient;