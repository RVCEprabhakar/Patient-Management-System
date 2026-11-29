import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const PatientDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [patient, setPatient] = useState(null);
    const [edit, setEdit] = useState(false);

    // Get particular patient
    const getPatient = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/patients/${id}`
            );

            setPatient(response.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getPatient();
    }, [id]);

    // Update patient
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData(e.target);

            const payload = {
                name: formData.get("name"),
                email: formData.get("email"),
                phone: formData.get("phone"),
                age: Number(formData.get("age")),
                gender: formData.get("gender"),
                address: formData.get("address")
            };

            await axios.put(
                `http://localhost:5000/api/patients/${id}`,
                payload
            );

            alert("Patient updated successfully");

            setEdit(false);
            getPatient();

        } catch (error) {
            console.log(error);
            alert("Failed to update patient");
        }
    };

    // Delete patient
    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this patient?"
        );

        if (confirmDelete) {
            try {
                await axios.delete(
                    `http://localhost:5000/api/patients/${id}`
                );

                alert("Patient deleted successfully");

                navigate("/dashboard");

            } catch (error) {
                console.log(error);
                alert("Failed to delete patient");
            }
        }
    };

    if (!patient) {
        return <h3>Loading patient details...</h3>;
    }

    return (
        <div style={{
            backgroundColor: "#f1f5f9",
            minHeight: "100vh",
            padding: "30px"
        }}>

            <div style={{
                backgroundColor: "white",
                maxWidth: "600px",
                margin: "auto",
                padding: "25px",
                borderRadius: "10px"
            }}>

                <h2 style={{ color: "#2563eb" }}>
                    Patient Details
                </h2>

                {edit ? (

                    <form onSubmit={handleUpdate}>

                        <p>
                            <label>Name:</label>
                            <input
                                type="text"
                                name="name"
                                defaultValue={patient.name}
                                required
                            />
                        </p>
                        

                        <p>
                            <label>Email:</label>
                            <input
                                type="email"
                                name="email"
                                defaultValue={patient.email}
                                required
                            />
                        </p>

                        <p>
                            <label>Phone:</label>
                            <input
                                type="text"
                                name="phone"
                                defaultValue={patient.phone}
                            />
                        </p>

                        <p>
                            <label>Age:</label>
                            <input
                                type="number"
                                name="age"
                                defaultValue={patient.age}
                            />
                        </p>

                        <p>
                            <label>Gender:</label>
                            <select
                                name="gender"
                                defaultValue={patient.gender}
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </p>

                        <p>
                            <label>Address:</label>
                            <textarea
                                name="address"
                                defaultValue={patient.address}
                            />
                        </p>

                        <button type="submit">
                            Save Changes
                        </button>

                        <button
                            type="button"
                            onClick={() => setEdit(false)}
                        >
                            Cancel
                        </button>

                    </form>

                ) : (

                    <div>
                        <p><strong>Patient ID:</strong> {patient._id}</p>
                        <p><strong>Name:</strong> {patient.name}</p>
                        <p><strong>Email:</strong> {patient.email}</p>
                        <p><strong>Phone:</strong> {patient.phone}</p>
                        <p><strong>Age:</strong> {patient.age}</p>
                        <p><strong>Gender:</strong> {patient.gender}</p>
                        <p><strong>Address:</strong> {patient.address}</p>

                        <button
                            onClick={() => setEdit(true)}
                            style={{
                                backgroundColor: "#2563eb",
                                color: "white",
                                padding: "10px 20px",
                                border: "none",
                                borderRadius: "5px",
                                marginRight: "10px",
                                cursor: "pointer"
                            }}
                        >
                            Edit
                        </button>

                        <button
                            onClick={handleDelete}
                            style={{
                                backgroundColor: "#dc2626",
                                color: "white",
                                padding: "10px 20px",
                                border: "none",
                                borderRadius: "5px",
                                cursor: "pointer"
                            }}
                        >
                            Delete
                        </button>
                    </div>

                )}

                <button
                    onClick={() => navigate("/dashboard")}
                    style={{ marginTop: "20px" }}
                >
                    Back to Dashboard
                </button>

            </div>

        </div>
    );
};

export default PatientDetails;