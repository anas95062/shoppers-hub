import { useEffect, useState } from "react";
import API from "../services/api";

function Admin() {

    const [products, setProducts] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        imageUrl: "",
        category: ""
    });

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

    const handleChange = (e) => {

        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            // 🔥 UPDATE PRODUCT
            if (editingId) {

                await API.put(
                    `/admin/products/${editingId}`,
                    product,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                alert("Product Updated ✅");

                setEditingId(null);

            } else {

                // 🔥 ADD PRODUCT
                await API.post(
                    "/admin/products",
                    product,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                alert("Product Added ✅");
            }

            setProduct({
                name: "",
                description: "",
                price: "",
                stock: "",
                imageUrl: "",
                category: ""
            });

            fetchProducts();

        } catch (error) {

            console.log(error);

            alert("Failed ❌");
        }
    };

    const deleteProduct = async (id) => {

        try {

            const token = localStorage.getItem("token");

            await API.delete(
                `/admin/products/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Product Deleted ❌");

            fetchProducts();

        } catch (error) {

            console.log(error);
        }
    };

    const editProduct = (item) => {

        setProduct({
            name: item.name,
            description: item.description,
            price: item.price,
            stock: item.stock,
            imageUrl: item.imageUrl,
            category: item.category
        });

        setEditingId(item.id);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (

        <div className="container mt-5">

            {/* ADD PRODUCT FORM */}

            <div className="card shadow p-4 mb-5">

                <h1 className="mb-4 fw-bold">
                    Admin Dashboard ⚙️
                </h1>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label">
                            Product Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            value={product.name}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Description
                        </label>

                        <textarea
                            name="description"
                            className="form-control"
                            rows="3"
                            value={product.description}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Price
                        </label>

                        <input
                            type="number"
                            name="price"
                            className="form-control"
                            value={product.price}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Stock
                        </label>

                        <input
                            type="number"
                            name="stock"
                            className="form-control"
                            value={product.stock}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Category
                        </label>

                        <select
                            name="category"
                            className="form-control"
                            value={product.category}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select Category
                            </option>

                            <option value="Mobile">
                                Mobile
                            </option>

                            <option value="Laptop">
                                Laptop
                            </option>

                            <option value="Headphone">
                                Headphone
                            </option>

                        </select>

                    </div>

                    <div className="mb-4">

                        <label className="form-label">
                            Image URL
                        </label>

                        <input
                            type="text"
                            name="imageUrl"
                            className="form-control"
                            value={product.imageUrl}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-dark w-100"
                    >
                        {editingId ? "Update Product" : "Add Product"}
                    </button>

                </form>

            </div>

            {/* PRODUCTS TABLE */}

            <div className="card shadow p-4">

                <h2 className="mb-4 fw-bold">
                    All Products
                </h2>

                <table className="table table-bordered table-hover">

                    <thead className="table-dark">

                    <tr>
                        <th>ID</th>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Action</th>
                    </tr>

                    </thead>

                    <tbody>

                    {products.map((item) => (

                        <tr key={item.id}>

                            <td>
                                {item.id}
                            </td>

                            <td>

                                <img
                                    src={item.imageUrl}
                                    alt={item.name}
                                    width="80"
                                    height="80"
                                    style={{
                                        objectFit: "cover",
                                        borderRadius: "10px"
                                    }}
                                />

                            </td>

                            <td>
                                {item.name}
                            </td>

                            <td>
                                ₹ {item.price}
                            </td>

                            <td>
                                {item.stock}
                            </td>

                            <td>

                                <div className="d-flex gap-2">

                                    <button
                                        className="btn btn-primary"
                                        onClick={() => editProduct(item)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        onClick={() =>
                                            deleteProduct(item.id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>

                            </td>

                        </tr>
                    ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Admin;