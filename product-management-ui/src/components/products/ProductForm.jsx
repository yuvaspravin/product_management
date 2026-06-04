import Button from "../ui/Button";
import Input from "../ui/Input";
import Spinner from "../ui/Spinner";

const fields = [
  {
    name: "productName",
    label: "Product Name",
    placeholder: "Enter product name",
    type: "text",
  },
  {
    name: "category",
    label: "Category",
    placeholder: "Enter category",
    type: "text",
  },
  {
    name: "price",
    label: "Price",
    placeholder: "Enter price",
    type: "number",
  },
  {
    name: "stock",
    label: "Stock",
    placeholder: "Enter stock",
    type: "number",
  },
];

const ProductForm = ({
  formData,
  handleChange,
  handleSubmit,
  editId,
  loading,
  onClose,
}) => {
  return (
    <div className="w-full">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {editId ? "Update Product" : "Add Product"}
        </h2>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Manage your inventory information
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              {field.label}
            </label>
            <Input
              id={field.name}
              type={field.type}
              name={field.name}
              value={formData[field.name]}
              placeholder={field.placeholder}
              disabled={loading}
              onChange={(e) => handleChange(e.target.name, e.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="success"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <Spinner size="sm" />
              {editId ? "Updating..." : "Saving..."}
            </span>
          ) : editId ? (
            "Update Product"
          ) : (
            "Save Product"
          )}
        </Button>
      </div>
    </div>
  );
};

export default ProductForm;
