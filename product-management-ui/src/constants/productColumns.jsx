import { FiEdit2, FiTrash2 } from "react-icons/fi";

import Button from "../components/ui/Button";

export const createProductColumns = ({ onEdit, onDelete }) => [
  { key: "id", header: "ID" },
  { key: "productName", header: "Product Name" },
  { key: "category", header: "Category" },
  {
    key: "price",
    header: "Price",
    render: (row) => `₹${row.price}`,
  },
  { key: "stock", header: "Stock" },
  {
    key: "actions",
    header: "Actions",
    render: (row) => (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onEdit(row)}
          aria-label={`Edit ${row.productName}`}
        >
          <FiEdit2 size={15} className="text-amber-500" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(row.id)}
          aria-label={`Delete ${row.productName}`}
        >
          <FiTrash2 size={15} className="text-rose-500" />
        </Button>
      </div>
    ),
  },
];
