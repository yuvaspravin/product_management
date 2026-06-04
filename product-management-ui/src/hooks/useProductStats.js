import { useMemo } from "react";

import { LOW_STOCK_THRESHOLD } from "../design-system/tokens";

const useProductStats = (products) => {
  return useMemo(() => {
    const totalProducts = products.length;
    const inventoryValue = products.reduce(
      (sum, p) => sum + Number(p.price || 0) * Number(p.stock || 0),
      0,
    );
    const lowStockCount = products.filter(
      (p) => Number(p.stock) < LOW_STOCK_THRESHOLD,
    ).length;
    const totalUnits = products.reduce(
      (sum, p) => sum + Number(p.stock || 0),
      0,
    );

    return {
      totalProducts,
      inventoryValue,
      lowStockCount,
      totalUnits,
    };
  }, [products]);
};

export default useProductStats;
