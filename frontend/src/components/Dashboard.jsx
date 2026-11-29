
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {

    const [patients, setPatients] = useState([]);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    const getPatients = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/patients"
            );

            setPatients(response.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getPatients();
    }, []);

    const filteredPatients = patients.filter((patient) => {
        return (
            patient._id.toLowerCase().includes(search.toLowerCase()) ||
            patient.name.toLowerCase().includes(search.toLowerCase()) ||
            patient.phone?.toString().includes(search) ||
            patient.email.toLowerCase().includes(search.toLowerCase())
        );
    });

    return (
        <div style={{
            backgroundColor: "#f1f5f9",
            minHeight: "100vh",
            padding: "30px"
        }}>

            <h2 style={{ color: "#2563eb" }}>
                Admin Dashboard
            </h2>

            <h3>Patient Records</h3>

            <input
                type="text"
                placeholder="Search by ID, Name, Phone or Email"
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    width: "350px",
                    padding: "10px",
                    marginBottom: "20px",
                    border: "1px solid #d1d5db",
                    borderRadius: "5px"
                }}
            />

            <table style={{
                width: "100%",
                backgroundColor: "white",
                borderCollapse: "collapse"
            }}>
                <thead>
                    <tr>
                        <th>Patient Name</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredPatients.length > 0 ? (
                        filteredPatients.map((patient) => (
                            <tr
                                key={patient._id}
                                style={{ textAlign: "center" }}
                            >
                                <td>{patient.name}</td>

                                <td>
                                    <button
                                        onClick={() => navigate(`/patient/${patient._id}`)}
                                        style={{
                                            backgroundColor: "#2563eb",
                                            color: "white",
                                            padding: "8px 15px",
                                            border: "none",
                                            borderRadius: "5px",
                                            cursor: "pointer"
                                        }}
                                    >
                                        View Details
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="2" style={{ padding: "20px" }}>
                                No patient records found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            <div style={{
                textAlign: "center",
                marginTop: "30px"
            }}>
                <button
                    onClick={() => navigate("/add-patient")}
                    style={{
                        backgroundColor: "#2563eb",
                        color: "white",
                        padding: "12px 25px",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}
                >
                    + Add Patient
                </button>
            </div>

        </div>
    );
};

export default Dashboard;
