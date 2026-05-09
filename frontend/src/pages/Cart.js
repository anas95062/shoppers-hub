import { useEffect, useState } from "react";
import API from "../services/api";

function Cart() {

    const [cartItems, setCartItems] = useState([]);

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

    const removeItem = async (id) => {

        try {

            const token = localStorage.getItem("token");

            await API.delete(
                `/cart/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            fetchCart();

        } catch (error) {

            console.log(error);
        }
    };

    const updateQuantity = async (id, quantity) => {

        try {

            const token = localStorage.getItem("token");

            await API.put(
                `/cart/${id}?quantity=${quantity}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            fetchCart();

        } catch (error) {

            console.log(error);
        }
    };

    const placeOrder = async () => {

        try {

            const token = localStorage.getItem("token");

            await API.post(
                "/orders/place",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Order placed successfully ✅");

            fetchCart();

        } catch (error) {

            console.log(error);
        }
    };

    const total = cartItems.reduce(
        (sum, item) =>
            sum + item.product.price * item.quantity,
        0
    );

    return (

        <div className="container mt-4">

            <h1 className="fw-bold mb-4">
                Your Cart 🛒
            </h1>

            {cartItems.length === 0 ? (

                <h4>Your cart is empty</h4>

            ) : (

                <>
                    {cartItems.map((item) => (

                        <div
                            key={item.id}
                            className="card shadow mb-4 p-3"
                        >

                            <div className="row align-items-center">

                                <div className="col-md-3">

                                    <img
                                        src={item.product.imageUrl}
                                        alt={item.product.name}
                                        className="img-fluid rounded"
                                        style={{
                                            height: "200px",
                                            objectFit: "cover"
                                        }}
                                    />

                                </div>

                                <div className="col-md-6">

                                    <h2 className="fw-bold">
                                        {item.product.name}
                                    </h2>

                                    <h4 className="mt-3">
                                        ₹ {item.product.price * item.quantity}
                                    </h4>

                                    <div
                                        className="d-flex align-items-center gap-3 mt-3"
                                    >

                                        <button
                                            className="btn btn-dark"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity - 1
                                                )
                                            }
                                        >
                                            -
                                        </button>

                                        <h5>
                                            {item.quantity}
                                        </h5>

                                        <button
                                            className="btn btn-dark"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>

                                <div className="col-md-3 text-end">

                                    <button
                                        className="btn btn-danger"
                                        onClick={() =>
                                            removeItem(item.id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                    <div className="card shadow p-4">

                        <h2 className="fw-bold">
                            Total: ₹ {total}
                        </h2>

                        <button
                            className="btn btn-success mt-3"
                            onClick={() => window.location.href = "/checkout"}
                        >
                            Checkout
                        </button>

                    </div>
                </>
            )}

        </div>
    );
}

export default Cart;