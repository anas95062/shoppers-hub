import { Link } from "react-router-dom";

function Success() {

    return (

        <div className="container mt-5">

            <div className="card shadow p-5 text-center">

                <h1 className="text-success fw-bold">
                    Payment Successful ✅
                </h1>

                <p className="mt-3 fs-5">
                    Your order has been placed successfully.
                </p>

                <Link
                    to="/orders"
                    className="btn btn-dark mt-3"
                >
                    View Orders
                </Link>

            </div>

        </div>
    );
}

export default Success;