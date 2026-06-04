import { ToastContainer } from "react-toastify";

import useTheme from "../hooks/useTheme";

const ToastHost = () => {
  const { isDark } = useTheme();

  return (
    <ToastContainer
      position="top-right"
      autoClose={3000}
      theme={isDark ? "dark" : "light"}
    />
  );
};

export default ToastHost;
