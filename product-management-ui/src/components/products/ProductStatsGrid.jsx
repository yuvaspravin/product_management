import {
  FiAlertTriangle,
  FiBox,
  FiDollarSign,
  FiPackage,
} from "react-icons/fi";

import { LOW_STOCK_THRESHOLD } from "../../design-system/tokens";
import { formatCurrency, formatNumber } from "../../utils/format";
import StatCard from "../ui/StatCard";

const ProductStatsGrid = ({ stats }) => (
  <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
    <StatCard
      label="Total products"
      value={formatNumber(stats.totalProducts)}
      hint="Active SKUs in catalog"
      icon={FiBox}
    />
    <StatCard
      label="Inventory value"
      value={formatCurrency(stats.inventoryValue)}
      hint="Price × stock across all items"
      icon={FiDollarSign}
      tone="success"
    />
    <StatCard
      label="Low stock"
      value={formatNumber(stats.lowStockCount)}
      hint={`Items below ${LOW_STOCK_THRESHOLD} units`}
      icon={FiAlertTriangle}
      tone={stats.lowStockCount > 0 ? "warning" : "default"}
    />
    <StatCard
      label="Total units"
      value={formatNumber(stats.totalUnits)}
      hint="Combined stock quantity"
      icon={FiPackage}
    />
  </div>
);

export default ProductStatsGrid;
