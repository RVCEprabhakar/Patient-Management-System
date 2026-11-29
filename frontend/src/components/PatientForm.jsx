
import React, { useState } from 'react';
import axios from 'axios';
const PatientForm = () => {

    const [state, setState] = useState({
        name: "",
        email: "",
        phone: "",
        age: "",
        gender: "",
        address: ""
    });

   

    const handleChange = (e) => {
        let { name, value } = e.target;
        setState({ ...state, [name]: value });
    };

   const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        let payload = {
            name: name,
            email: email,
            phone: phone,
            age: age,
            gender: gender,
            address: address
        };

        const response = await axios.post(
            "http://localhost:5000/api/patients",
            payload
        );

        alert("Patient added successfully");
        console.log(response.data);

    } catch (error) {
        console.log(error);
        alert("Failed to add patient");
    }
};
    return (
        <div style={{
            backgroundColor: "#f1f5f9",
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>

            <div style={{
                backgroundColor: "white",
                padding: "30px",
                width: "500px",
                borderRadius: "10px",
                boxShadow: "0px 2px 10px #ccc"
            }}>

                <h2 style={{ textAlign: "center", color: "#2563eb" }}>
                    Patient Registration
                </h2>

                <p style={{ textAlign: "center", color: "gray" }}>
                    Enter patient details below
                </p>

                <form onSubmit={handleSubmit}>

                    <div style={fieldStyle}>
                        <label style={labelStyle}>Name:</label>
                        <input type="text" name="name"
                            placeholder="Enter full name"
                            onChange={handleChange} required
                            style={inputStyle} />
                    </div>

                    <div style={fieldStyle}>
                        <label style={labelStyle}>Email:</label>
                        <input type="email" name="email"
                            placeholder="Enter email address"
                            onChange={handleChange} required
                            style={inputStyle} />
                    </div>

                    <div style={fieldStyle}>
                        <label style={labelStyle}>Phone:</label>
                        <input type="tel" name="phone"
                            placeholder="Enter phone number"
                            onChange={handleChange}
                            style={inputStyle} />
                    </div>

                    <div style={fieldStyle}>
                        <label style={labelStyle}>Age:</label>
                        <input type="number" name="age"
                            placeholder="Enter age"
                            onChange={handleChange}
                            style={inputStyle} />
                    </div>

                    <div style={fieldStyle}>
                        <label style={labelStyle}>Gender:</label>
                        <select name="gender" onChange={handleChange}
                            style={inputStyle}>
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div style={fieldStyle}>
                        <label style={labelStyle}>Address:</label>
                        <textarea name="address"
                            placeholder="Enter address"
                            rows="3"
                            onChange={handleChange}
                            style={inputStyle} />
                    </div>

                    <button type="submit" style={buttonStyle}>
                        Add Patient
                    </button>

                </form>
            </div>
        </div>
    );
};

const fieldStyle = {
    display: "flex",
    alignItems: "center",
    marginBottom: "15px",
    gap: "10px"
};

const labelStyle = {
    width: "90px",
    fontWeight: "bold"
};

const inputStyle = {
    flex: 1,
    padding: "10px",
    border: "1px solid #d1d5db",
    borderRadius: "5px",
    backgroundColor: "#ffffff",
    color: "#333333",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box"
};

const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px"
};

export default PatientForm;
