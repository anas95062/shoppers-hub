import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const role = localStorage.getItem("role");

    const handleLogout = () => {

        localStorage.removeItem("token");

        navigate("/login");

        window.location.reload();
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <Link
                    className="navbar-brand fw-bold"
                    to="/"
                >
                    Shoppers Hub 🛒
                </Link>

                <div className="d-flex gap-3">

                    <Link
                        className="nav-link text-white"
                        to="/"
                    >
                        Home
                    </Link>

                    {!token && (
                        <>
                            <Link
                                className="nav-link text-white"
                                to="/login"
                            >
                                Login
                            </Link>

                            <Link
                                className="nav-link text-white"
                                to="/register"
                            >
                                Register
                            </Link>
                        </>
                    )}

                    {token && (
                        <>
                            <Link
                                className="nav-link text-white"
                                to="/cart"
                            >
                                Cart
                            </Link>

                            <Link
                                className="nav-link text-white"
                                to="/orders"
                            >
                                Orders
                            </Link>

                            {role === "ADMIN" && (

                                <Link
                                    className="nav-link text-white"
                                    to="/admin"
                                >
                                    Admin
                                </Link>
                            )}

                            <Link
                                className="nav-link text-white"
                                to="/wishlist"
                            >
                                Wishlist
                            </Link>

                            <button
                                className="btn btn-danger"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    )}

                </div>

            </div>

        </nav>
    );
}

export default Navbar;