import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {

        try {

            const response = await API.get("/products");

            setProducts(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const addToCart = async (productId) => {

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

            alert("Added to cart ✅");

        } catch (error) {

            console.log(error);
        }
    };

    const filteredProducts = products.filter((product) => {

        const matchesSearch =
            product.name
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesCategory =
            category === "All"
                ? true
                : product.category === category;

        return matchesSearch && matchesCategory;
    });

    const addWishlist = async (productId) => {

        try {

            const token = localStorage.getItem("token");

            await API.post(
                `/wishlist/add/${productId}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Added to wishlist ❤️");

        } catch (error) {

            console.log(error);

            alert("Already added");
        }
    };

    return (

        <div className="container mt-4">

            <h1 className="mb-4 fw-bold">
                Shoppers Hub 🛒
            </h1>

            <div className="mb-4">

                <input
                    type="text"
                    placeholder="Search products..."
                    className="form-control"
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

            </div>

            <div className="mb-4 d-flex gap-2">

                        <button
                            className={`btn ${
                                category === "All"
                                    ? "btn-dark"
                                    : "btn-outline-dark"
                            }`}
                            onClick={() => setCategory("All")}
                        >
                            All
                        </button>

                        <button
                            className={`btn ${
                                category === "Mobile"
                                    ? "btn-dark"
                                    : "btn-outline-dark"
                            }`}
                            onClick={() => setCategory("Mobile")}
                        >
                            Mobiles
                        </button>

                        <button
                            className={`btn ${
                                category === "Laptop"
                                    ? "btn-dark"
                                    : "btn-outline-dark"
                            }`}
                            onClick={() => setCategory("Laptop")}
                        >
                            Laptops
                        </button>

                        <button
                            className={`btn ${
                                category === "Headphone"
                                    ? "btn-dark"
                                    : "btn-outline-dark"
                            }`}
                            onClick={() => setCategory("Headphone")}
                        >
                            Headphones
                        </button>

                    </div>

            <div className="row">

                {filteredProducts.map((product) => (

                    <div
                        className="col-md-4 mb-4"
                        key={product.id}
                    >

                        <div className="card shadow h-100">

                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="card-img-top"
                                style={{
                                    height: "250px",
                                    objectFit: "cover"
                                }}
                            />

                            <div className="card-body">

                                <h3 className="card-title">
                                    {product.name}
                                </h3>

                                <p className="text-muted">
                                    {product.description}
                                </p>

                                <h4 className="fw-bold">
                                    ₹ {product.price}
                                </h4>

                                <p>
                                    Stock: {product.stock}
                                </p>

                                <div className="d-flex gap-2">

                                    <button
                                        className="btn btn-dark w-100"
                                        onClick={() =>
                                            addToCart(product.id)
                                        }
                                    >
                                        Add To Cart
                                    </button>

                                    <button
                                        className="btn btn-secondary"
                                        onClick={() =>
                                            addWishlist(product.id)
                                        }
                                    >
                                        ❤️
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

export default Home;