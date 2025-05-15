import { useLocation, useNavigate } from "react-router-dom";
import FormContianer from "../components/ui/FormContianer";
import { useState } from "react";
import Spinner from "../components/ui/Spinner";
import { useResetPasswordMutation } from "../store/Api/UserApi";
import { toast } from "react-toastify";

export default function PasswordReset() {
  const [resetPassword, { isLoading, isError, error }] =
    useResetPasswordMutation();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [values, setValues] = useState({});
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");
  const email = queryParams.get("email");
  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
      email: email,
      token: token,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await resetPassword(values);
      if (result.error) {
        if (result.error.status === 422) {
          toast.error("Password reset failed: " + (result.error.data?.message || "Invalid data"));
        } else {
          toast.error("Password reset failed: " + (result.error.data?.message || "Unknown error"));
        }
      } else if (result.data) {
        toast.success("Password has been changed");
        navigate("/login");
      }
    } catch (error) {
      toast.error("Password reset failed");
    }
  };

  return (
    <FormContianer>
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 lg:px-8 ">
        <form
          onSubmit={handleSubmit}
          className="mt-6 mb-0 space-y-4 rounded-lg p-4 shadow-lg sm:p-6 lg:p-8 bg-light"
        >
          <p className="text-center text-lg font-medium text-dark">
            Reset Password
          </p>

          <div>
            <div className="relative">
              <input
                id="newPassword"
                name="password"
                type={showNewPassword ? "text" : "password"}
                onChange={handleChange}
                placeholder="Enter your new password"
                className="w-full rounded-md border border-gray-300 p-4 pe-12 text-sm shadow focus:border-primary focus:ring-2 focus:ring-primary transition"
              />
              <button
                type="button"
                className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-gray-700"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
            {isError && error.data.message && (
              <p className="text-sm text-red-500">{error.data.message}</p>
            )}
          </div>
          <div>
            <div className="relative">
              <input
                id="confirmPassword"
                name="password_confirmation"
                type={showConfirmPassword ? "text" : "password"}
                onChange={handleChange}
                placeholder="Confirm your new password"
                className="w-full rounded-lg  p-4 pe-12 text-sm shadow-xs"
              />
              <button
                type="button"
                className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-gray-700"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="block w-full cursor-pointer rounded-md bg-primary px-5 py-3 text-sm font-semibold text-light hover:bg-primary-dark transition"
          >
            {isLoading ? <Spinner /> : "Reset Password"}
          </button>
        </form>
      </div>
    </FormContianer>
  );
}
