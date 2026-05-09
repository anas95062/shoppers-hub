import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    const [address, setAddress] = useState({
        fullName: "",
        phone: "",
        addressLine: "",
        city: "",
        pincode: ""
    });

    const handleChange = (e) => {

        setAddress({
            ...address,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        // Save temporarily
        localStorage.setItem(
            "shippingAddress",
            JSON.stringify(address)
        );

        navigate("/payment");
    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h1 className="fw-bold mb-4">
                    Checkout 📍
                </h1>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            className="form-control"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            className="form-control"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <textarea
                            name="addressLine"
                            placeholder="Full Address"
                            className="form-control"
                            rows="3"
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="row">

                        <div className="col-md-6 mb-3">

                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                className="form-control"
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-6 mb-3">

                            <input
                                type="text"
                                name="pincode"
                                placeholder="Pincode"
                                className="form-control"
                                onChange={handleChange}
                                required
                            />

                        </div>

                    </div>

                    <button
                        className="btn btn-dark w-100"
                        type="submit"
                    >
                        Proceed To Payment
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Checkout;