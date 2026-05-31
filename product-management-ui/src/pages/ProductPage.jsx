/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import "../styles/product.css";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";
import { toast } from "react-toastify";
import { productSchema } from "../validations/productSchema";

const initialForm = {
  productName: "",
  category: "",
  price: "",
  stock: "",
};

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getProducts();

      setProducts(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSubmit = async () => {
    try {
      const validationResult = productSchema.safeParse(formData);

      console.log(validationResult, "validationResult");

      if (!validationResult.success) {
        toast.error(validationResult.error.issues[0].message);
        return;
      }

      setLoading(true);

      if (editId) {
        await updateProduct(editId, formData);

        toast.success("Product updated successfully");
      } else {
        await createProduct(formData);

        toast.success("Product added successfully");
      }

      setFormData(initialForm);
      setEditId(null);

      await fetchProducts();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditId(product.id);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    try {
      await deleteProduct(id);

      toast.success("Product deleted successfully");

      fetchProducts();
    } catch (error) {
      toast.error("Failed to delete product");
    }
  };

  if (loading && products.length === 0) {
    return <div className="loader-container">Loading products...</div>;
  }

  return (
    <div className="page-container">
      {" "}
      <div className="header-section">
        {" "}
        <h1>Product Management</h1>{" "}
        <p>Manage inventory and product information</p>{" "}
      </div>
      <div className="top-section">
        <ProductForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          editId={editId}
          loading={loading}
        />

        <div className="summary-card">
          <h3>Inventory Summary</h3>

          <div className="summary-item">
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>
        </div>
      </div>
      <ProductTable
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default ProductPage;
