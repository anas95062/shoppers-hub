import { useEffect, useState } from "react";
import API from "../services/api";

function Wishlist() {

    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {

        fetchWishlist();

    }, []);

    const fetchWishlist = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/wishlist",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setWishlist(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const removeWishlist = async (id) => {

        try {

            const token = localStorage.getItem("token");

            await API.delete(
                `/wishlist/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            fetchWishlist();

        } catch (error) {

            console.log(error);
        }
    };

    const moveToCart = async (productId) => {

        try {

            const token = localStorage.getItem("token");

            await API.post(
                `/cart/add/${productId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Moved to cart ✅");

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="container mt-4">

            <h1 className="fw-bold mb-4">
                My Wishlist ❤️
            </h1>

            <div className="row">

                {wishlist.map((item) => (

                    <div
                        className="col-md-4 mb-4"
                        key={item.id}
                    >

                        <div className="card shadow h-100">

                            <img
                                src={item.product.imageUrl}
                                alt={item.product.name}
                                className="card-img-top"
                                style={{
                                    height: "250px",
                                    objectFit: "cover"
                                }}
                            />

                            <div className="card-body">

                                <h3>
                                    {item.product.name}
                                </h3>

                                <h4 className="fw-bold">
                                    ₹ {item.product.price}
                                </h4>

                                <div className="d-flex gap-2 mt-3">

                                    <button
                                        className="btn btn-dark w-100"
                                        onClick={() =>
                                            moveToCart(
                                                item.product.id
                                            )
                                        }
                                    >
                                        Add To Cart
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        onClick={() =>
                                            removeWishlist(item.id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Wishlist;