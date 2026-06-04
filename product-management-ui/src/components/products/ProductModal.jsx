import Modal from "../ui/Modal";
import ProductForm from "./ProductForm";

const ProductModal = ({
  open,
  onClose,
  formData,
  handleChange,
  handleSubmit,
  editId,
  loading,
}) => {
  return (
    <Modal open={open} onClose={onClose}>
      <ProductForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        editId={editId}
        loading={loading}
        onClose={onClose}
      />
    </Modal>
  );
};

export default ProductModal;
