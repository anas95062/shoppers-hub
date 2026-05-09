import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Payment() {

    const [cartItems, setCartItems] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        fetchCart();

    }, []);

    const fetchCart = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/cart",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCartItems(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const total = cartItems.reduce(
        (sum, item) =>
            sum + item.product.price * item.quantity,
        0
    );

    const handlePayment = async () => {

        try {

            const token = localStorage.getItem("token");

            // Total amount
            const totalAmount = total;

            // Create razorpay order
            const response = await API.post(
                `/payment/create-order?amount=${totalAmount}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const order = response.data;

            const options = {

                key: "rzp_test_SmS1fMgq7rgjMc",

                amount: order.amount,

                currency: order.currency,

                name: "Shoppers Hub",

                description: "Test Transaction",

                order_id: order.id,



                handler: async function () {

                    // Place order after success
                    await API.post(
                        "/orders/place",
                        {},
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }
                    );

                    navigate("/success");
                },

                theme: {
                    color: "#212529"
                }
            };

            const razor = new window.Razorpay(options);

            razor.open();

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h1 className="fw-bold mb-4">
                    Payment 💳
                </h1>

                <h3 className="mb-3">
                    Order Summary
                </h3>

                {cartItems.map((item) => (

                    <div
                        key={item.id}
                        className="d-flex justify-content-between mb-2"
                    >

                        <span>
                            {item.product.name}
                            {" "}
                            x
                            {" "}
                            {item.quantity}
                        </span>

                        <span>
                            ₹
                            {" "}
                            {item.product.price * item.quantity}
                        </span>

                    </div>
                ))}

                <hr />

                <h3 className="fw-bold">
                    Total: ₹ {total}
                </h3>

                <button
                    className="btn btn-success w-100 mt-4"
                    onClick={handlePayment}
                >
                    Pay Now
                </button>

            </div>

        </div>
    );
}

export default Payment;