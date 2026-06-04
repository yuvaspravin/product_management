import { useMemo } from "react";
import { FiPackage } from "react-icons/fi";

import { createProductColumns } from "../../constants/productColumns";
import Table from "../ui/Table";

const ProductTableSection = ({
  products,
  loading,
  onEdit,
  onDelete,
}) => {
  const columns = useMemo(
    () => createProductColumns({ onEdit, onDelete }),
    [onEdit, onDelete],
  );

  return (
    <Table
      columns={columns}
      data={products}
      loading={loading}
      emptyMessage="No products yet. Add your first product."
      emptyIcon={FiPackage}
    />
  );
};

export default ProductTableSection;
