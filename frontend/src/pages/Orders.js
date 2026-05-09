import { useEffect, useState } from "react";
import API from "../services/api";

function Orders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        fetchOrders();

    }, []);

    const fetchOrders = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/orders",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setOrders(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="container mt-4">

            <h1 className="fw-bold mb-4">
                Your Orders 📦
            </h1>

            {orders.length === 0 ? (

                <h4>No orders found</h4>

            ) : (

                orders.map((order) => (

                    <div
                        key={order.id}
                        className="card shadow mb-4 p-4"
                    >

                        <h2 className="fw-bold">
                            Order ID: {order.id}
                        </h2>

                        <hr />

                        <p className="fs-5">

                            <strong>Products:</strong>
                            {" "}
                            {order.products}

                        </p>

                        <h3 className="fw-bold text-success">

                            Total: ₹ {order.totalAmount}

                        </h3>

                    </div>
                ))
            )}

        </div>
    );
}

export default Orders;