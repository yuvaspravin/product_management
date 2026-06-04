import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import ProductModal from "../components/products/ProductModal";
import ProductStatsGrid from "../components/products/ProductStatsGrid";
import ProductTableSection from "../components/products/ProductTableSection";
import RecentActivity from "../components/products/RecentActivity";
import useAuth from "../hooks/useAuth";
import useProductForm from "../hooks/useProductForm";
import useProductStats from "../hooks/useProductStats";
import useProducts from "../hooks/useProducts";
import useRegisterDashboardBar from "../hooks/useRegisterDashboardBar";

const ProductPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const formApi = useProductForm();
  const { formData, handleChange } = formApi;

  const {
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
  } = useProducts(formApi);

  const stats = useProductStats(products);

  const handleLogout = useCallback(() => {
    logout();
    navigate("/login", { replace: true });
  }, [logout, navigate]);

  const barConfig = useMemo(
    () => ({
      title: "Products",
      subtitle: "Catalog, inventory, and stock health",
      onAdd: openAddModal,
      onLogout: handleLogout,
    }),
    [openAddModal, handleLogout],
  );

  useRegisterDashboardBar(barConfig);

  return (
    <>
      <ProductStatsGrid stats={stats} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_280px]">
        <ProductTableSection
          products={products}
          loading={listLoading}
          onEdit={openEditModal}
          onDelete={removeProduct}
        />
        <RecentActivity activities={activities} />
      </div>

      <ProductModal
        open={isModalOpen}
        onClose={closeModal}
        formData={formData}
        handleChange={handleChange}
        handleSubmit={submitProduct}
        editId={editId}
        loading={submitLoading}
      />
    </>
  );
};

export default ProductPage;
