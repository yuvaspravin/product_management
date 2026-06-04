import { useContext } from "react";

import { ConfirmContext } from "../contexts/ConfirmContext";

const useConfirm = () => {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error("useConfirm must be used within ConfirmProvider");
  }
  return context;
};

export default useConfirm;
