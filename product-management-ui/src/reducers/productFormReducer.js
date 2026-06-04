export const initialState = {
  productName: "",
  category: "",
  price: "",
  stock: "",
};

export const productFormReducer = (state, action) => {
  switch (action.type) {
    case "SET_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "SET_PRODUCT":
      return action.payload;

    case "RESET":
      return initialState;

    default:
      return state;
  }
};
