import { useReducer } from "react";

import {
  initialState,
  productFormReducer,
} from "../reducers/productFormReducer";

const useProductForm = () => {
  const [formData, dispatch] = useReducer(productFormReducer, initialState);

  const handleChange = (name, value) => {
    dispatch({
      type: "SET_FIELD",
      field: name,
      value,
    });
  };

  const resetForm = () => {
    dispatch({
      type: "RESET",
    });
  };

  const setProduct = (product) => {
    dispatch({
      type: "SET_PRODUCT",
      payload: product,
    });
  };

  return {
    formData,
    handleChange,
    resetForm,
    setProduct,
  };
};

export default useProductForm;
