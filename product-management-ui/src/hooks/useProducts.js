/* eslint-disable react-hooks/set-state-in-effect */

import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import useConfirm from "./useConfirm";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../services/productService";
import { productSchema } from "../validations/productSchema";

const formatActivityTime = () =>
  new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

let activityId = 0;

const pushActivity = (setActivities, type, message) => {
  setActivities((prev) =>
    [
      {
        id: ++activityId,
        type,
        message,
        time: formatActivityTime(),
      },
      ...prev,
    ].slice(0, 8),
  );
};

const useProducts = (formApi) => {
  const { formData, resetForm, setProduct } = formApi;
  const { confirm } = useConfirm();

  const [products, setProducts] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activities, setActivities] = useState([]);

  const fetchProducts = useCallback(async () => {
    try {
      setListLoading(true);
      const response = await getProducts();
      setProducts(response.data);
    } catch {
      toast.error("Failed to load products");
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const openAddModal = useCallback(() => {
    resetForm();
    setEditId(null);
    setIsModalOpen(true);
  }, [resetForm]);

  const openEditModal = useCallback(
    (product) => {
      setProduct(product);
      setEditId(product.id);
      setIsModalOpen(true);
    },
    [setProduct],
  );

  const closeModal = useCallback(() => {
    resetForm();
    setEditId(null);
    setIsModalOpen(false);
  }, [resetForm]);

  const submitProduct = useCallback(async () => {
    const validationResult = productSchema.safeParse(formData);
    if (!validationResult.success) {
      toast.error(validationResult.error.issues[0].message);
      return;
    }

    try {
      setSubmitLoading(true);
      if (editId) {
        await updateProduct(editId, formData);
        toast.success("Product updated successfully");
        pushActivity(
          setActivities,
          "update",
          `Updated "${formData.productName}"`,
        );
      } else {
        await createProduct(formData);
        toast.success("Product added successfully");
        pushActivity(
          setActivities,
          "create",
          `Added "${formData.productName}"`,
        );
      }
      closeModal();
      await fetchProducts();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSubmitLoading(false);
    }
  }, [formData, editId, closeModal, fetchProducts]);

  const removeProduct = useCallback(
    async (id) => {
      const product = products.find((p) => p.id === id);
      const name = product?.productName ?? "this product";

      const confirmed = await confirm({
        title: "Delete product",
        description: `Remove "${name}" from your catalog? This cannot be undone.`,
        confirmLabel: "Delete",
        cancelLabel: "Cancel",
        variant: "danger",
      });

      if (!confirmed) return;

      try {
        await deleteProduct(id);
        toast.success("Product deleted successfully");
        pushActivity(setActivities, "delete", `Deleted "${name}"`);
        await fetchProducts();
      } catch {
        toast.error("Failed to delete product");
      }
    },
    [confirm, products, fetchProducts],
  );

  return {
    products,
    activities,
    listLoading,
    submitLoading,
    editId,
    isModalOpen,
    openAddModal,
    openEditModal,
    closeModal,
    submitProduct,
    removeProduct,
  };
};

export default useProducts;
