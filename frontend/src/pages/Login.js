import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await API.post(
                "/auth/login",
                formData
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem("role", response.data.role);

            alert("Login Successful ✅");

            navigate("/");

            window.location.reload();

        } catch (error) {

            alert("Invalid Credentials ❌");

            console.log(error);
        }
    };

    return (

        <div
            className="container d-flex justify-content-center align-items-center"
            style={{ height: "90vh" }}
        >

            <div
                className="card shadow p-4"
                style={{
                    width: "400px",
                    borderRadius: "15px"
                }}
            >

                <h2 className="text-center mb-4 fw-bold">
                    Login
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter email"
                            className="form-control"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter password"
                            className="form-control"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button
                        className="btn btn-dark w-100"
                        type="submit"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;