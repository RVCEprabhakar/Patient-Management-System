
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


const AdminLogin = () => {
    const navigate = useNavigate();

    const [state, setState] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        let { name, value } = e.target;
        setState({ ...state, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let payload = {
                email: state.email,
                password: state.password
            };

            const response = await axios.post(
                "http://localhost:5000/api/admin/login",
                payload
            );

            alert("Login successful");
            navigate("/dashboard");
            console.log(response.data);

        } catch (error) {
            console.log(error);
            alert("Invalid email or password");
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
                width: "350px",
                borderRadius: "10px",
                boxShadow: "0px 2px 10px #ccc"
            }}>

                <h2 style={{
                    textAlign: "center",
                    color: "#2563eb"
                }}>
                    Admin Login
                </h2>

                <p style={{
                    textAlign: "center",
                    color: "gray"
                }}>
                    Login to access the dashboard
                </p>

                <form onSubmit={handleSubmit}>

                    <div style={{ marginBottom: "15px" }}>
                        <label>Email:</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        />
                    </div>

                    <div style={{ marginBottom: "20px" }}>
                        <label>Password:</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter password"
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        />
                    </div>

                    <button type="submit" style={buttonStyle}>
                        Login
                    </button>

                </form>
            </div>
        </div>
    );
};

const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "8px",
    border: "1px solid #d1d5db",
    borderRadius: "5px",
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

export default AdminLogin;
