import React from "react";

const fields = [
  {
    name: "productName",
    placeholder: "Product Name",
    type: "text",
  },
  {
    name: "category",
    placeholder: "Category",
    type: "text",
  },
  {
    name: "price",
    placeholder: "Price",
    type: "number",
  },
  {
    name: "stock",
    placeholder: "Stock",
    type: "number",
  },
];

const ProductForm = ({
  formData,
  setFormData,
  handleSubmit,
  editId,
  loading,
}) => {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="form-card">
      <h2>{editId ? "Update Product" : "Add Product"}</h2>

      {fields.map((field) => (
        <input
          key={field.name}
          type={field.type}
          name={field.name}
          placeholder={field.placeholder}
          value={formData[field.name]}
          onChange={handleChange}
          disabled={loading}
        />
      ))}

      <button type="button" onClick={handleSubmit} disabled={loading}>
        {loading
          ? editId
            ? "Updating..."
            : "Saving..."
          : editId
            ? "Update Product"
            : "Add Product"}
      </button>
    </div>
  );
};

export default ProductForm;
