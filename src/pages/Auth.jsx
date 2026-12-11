
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const { signUp, user, logout, login } = useContext(AuthContext);

  const [mode, setMode] = useState("signup");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const toggleAuth = () => {
    setMode((prev) => (prev === "signup" ? "login" : "signup"));
    setError(null);
    reset();
  };

  const onSubmit = (data) => {
    setError(null);

    let result;

    if (mode === "signup") {
      result = signUp(data.username, data.email, data.password);
    } else {
      result = login(data.email, data.password);
    }

    if (result.success) {
      reset();
      navigate("/");
    } else {
      setError(result.error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <div className="page">
      <div className="container">

        {user && (
          <div className="status-message">
            <p>User logged in: {user.email}</p>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}

        <h1 className="page-title">
          {mode === "signup" ? "Sign Up" : "Login"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">

          {error && (
            <div className="error-message">{error}</div>
          )}

          {/* Username */}
          {mode === "signup" && (
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 3,
                    message: "Username must be at least 3 characters",
                  },
                })}
              />

              {errors.username && (
                <span className="form-error">
                  {errors.username.message}
                </span>
              )}
            </div>
          )}

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
            />

            {errors.email && (
              <span className="form-error">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
                maxLength: {
                  value: 12,
                  message: "Password must not exceed 12 characters",
                },
              })}
            />

            {errors.password && (
              <span className="form-error">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Confirm Password */}
          {mode === "signup" && (
            <div className="form-group">
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <input
                type="password"
                id="confirmPassword"
                {...register("confirmationPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />

              {errors.confirmationPassword && (
                <span className="form-error">
                  {errors.confirmationPassword.message}
                </span>
              )}
            </div>
          )}

          <button type="submit" className="btn-submit">
            {mode === "signup" ? "Sign Up" : "Login"}
          </button>

        </form>

        <div className="auth-switch">
          {mode === "signup" ? (
            <p>
              Already have an account?{" "}
              <span className="login-link" onClick={toggleAuth}>
                Login
              </span>
            </p>
          ) : (
            <p>
              Don't have an account?{" "}
              <span className="login-link" onClick={toggleAuth}>
                Sign Up
              </span>
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
