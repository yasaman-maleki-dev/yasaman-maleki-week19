import React, { useEffect, useState } from "react";
import styles from "./ProductTable.module.css";
import { FaTrashAlt, FaEdit } from "react-icons/fa";

const ProductTable = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    quantity: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [editingProduct, setEditingProduct] = useState({
    name: "",
    price: "",
    quantity: "",
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/products");
        const data = await res.json();
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        setError("Error retrieving data");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);


  useEffect(() => {
    let temp = [...products];
    if (search)
      temp = temp.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    setFilteredProducts(temp);
  }, [search, products]);

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.quantity) return;
    const newP = { ...newProduct, id: Date.now() };
    setProducts([...products, newP]);
    setNewProduct({ name: "", price: "", quantity: "" });
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setEditingProduct({ name: p.name, price: p.price, quantity: p.quantity });
  };

  const handleSaveEdit = () => {
    setProducts(
      products.map((p) =>
        p.id === editingId ? { ...p, ...editingProduct } : p
      )
    );
    setEditingId(null);
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  if (loading) return <p className={styles.loading}>Loading...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.header}>
          <button className={styles.addBtn} onClick={handleAddProduct}>
            Add product
          </button>
          <input
            type="text"
            placeholder="Product search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.addForm}>
          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Number"
            value={newProduct.quantity}
            onChange={(e) =>
              setNewProduct({ ...newProduct, quantity: e.target.value })
            }
          />
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Price</th>
              <th>Number</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="4">No product found</td>
              </tr>
            ) : (
              filteredProducts.map((p) => (
                <tr key={p.id}>
                  <td>
                    {editingId === p.id ? (
                      <input
                        value={editingProduct.name}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            name: e.target.value,
                          })
                        }
                      />
                    ) : (
                      p.name
                    )}
                  </td>
                  <td>
                    {editingId === p.id ? (
                      <input
                        type="number"
                        value={editingProduct.price}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            price: e.target.value,
                          })
                        }
                      />
                    ) : (
                      `${p.price} تومان`
                    )}
                  </td>
                  <td>
                    {editingId === p.id ? (
                      <input
                        type="number"
                        value={editingProduct.quantity}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            quantity: e.target.value,
                          })
                        }
                      />
                    ) : (
                      p.quantity
                    )}
                  </td>
                  <td>
                    {editingId === p.id ? (
                      <button
                        className={styles.saveBtn}
                        onClick={handleSaveEdit}
                      >
                        ذخیره
                      </button>
                    ) : (
                      <>
                        <button
                          className={styles.editBtn}
                          onClick={() => startEdit(p)}
                        >
                          <FaEdit />
                        </button>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => handleDelete(p.id)}
                        >
                          <FaTrashAlt />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
