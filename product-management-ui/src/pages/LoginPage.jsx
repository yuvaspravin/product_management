import { useCallback, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Spinner from "../components/ui/Spinner";
import ThemeToggle from "../components/ui/ThemeToggle";
import useAuth from "../hooks/useAuth";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, authLoading, isAuthenticated } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      if (!username.trim() || !password.trim()) {
        toast.error("Username and password are required");
        return;
      }
      try {
        await login({ username: username.trim(), password });
        toast.success("Welcome back");
        navigate("/", { replace: true });
      } catch {
        toast.error("Invalid username or password");
      }
    },
    [login, username, password, navigate],
  );

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <Card className="w-full max-w-sm p-6">
        <div className="mb-6">
          <h1 className="text-lg font-semibold text-[var(--color-foreground)]">
            Sign in
          </h1>
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            Inventory · Product OS
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="mb-1.5 block text-xs font-medium text-[var(--color-muted-foreground)]"
            >
              Username
            </label>
            <Input
              id="username"
              name="username"
              autoComplete="username"
              value={username}
              disabled={authLoading}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-medium text-[var(--color-muted-foreground)]"
            >
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              disabled={authLoading}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={authLoading}
          >
            {authLoading ? (
              <span className="inline-flex items-center gap-2">
                <Spinner size="sm" />
                Signing in...
              </span>
            ) : (
              "Sign in"
            )}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default LoginPage;
