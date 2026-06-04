import { FiMoon, FiSun } from "react-icons/fi";

import useTheme from "../../hooks/useTheme";
import Button from "./Button";

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <FiSun size={16} /> : <FiMoon size={16} />}
    </Button>
  );
};

export default ThemeToggle;
