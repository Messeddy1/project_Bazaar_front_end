import { Link, useNavigate } from "react-router-dom";
import FormContianer from "../components/ui/FormContianer";
import { useEffect, useState } from "react";
import { selectUser, setUser } from "../store/AuthSlice";
import { useDispatch, useSelector } from "react-redux";
import { useRegisterMutation } from "../store/Api/AuthApi";
import Spinner from "../components/ui/Spinner";
import { toast } from "react-toastify";

export default function Register() {
  const [form, setform] = useState({});
  const [error, setError] = useState(null);
  const navigation = useNavigate();
  const dispatch = useDispatch();
  const [showPassword, setShoPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { user } = useSelector(selectUser);
  useEffect(() => {
    if (user) {
      navigation("/");
    }
  }, [user, navigation]);
  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };
  const [register, { isError, isLoading }] = useRegisterMutation();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await register(form).unwrap();
      dispatch(setUser(response));
      navigation("/login");
      toast.success("Registration successful");
    } catch (error) {
      setError(error.data.errors);
      toast.error("Registration failed");
    }
  };
  return (
    <FormContianer>
      <div className="mx-auto bg-light max-w-2xl  text-dark p-6 rounded-md ">
        <h1 className="text-center text-2xl font-semibold mt-2">
          Get started today!
        </h1>
        <p className="text-center text-lg font-medium text-dark">Sign up</p>
        <form
          onSubmit={handleSubmit}
          className="mt-6 mb-0 space-y-4 rounded-lg p-4 sm:p-6 lg:p-8 bg-light"
        >
          <div className="grid grid-cols-2 gap-2">
            <div>
              <input
                type="text"
                className="w-full rounded-lg border-secondary p-4 pe-12 text-sm shadow-xs"
                placeholder="First Name"
                name="first_name"
                onChange={handleChange}
              />
              {isError && error.first_name && (
                <p className="text-sm text-red-500">{error.first_name}</p>
              )}
            </div>
            <div>
              <input
                type="text"
                onChange={handleChange}
                name="last_name"
                className="w-full rounded-lg border-secondary p-4 pe-12 text-sm shadow-xs"
                placeholder="Last Name"
              />
              {isError && error.last_name && (
                <p className="text-sm text-red-500">{error.last_name}</p>
              )}
            </div>
          </div>
          <div>
            <input
              type="email"
              className="w-full rounded-lg border-secondary p-4 pe-12 text-sm shadow-xs"
              placeholder="Enter email"
              name="email"
              onChange={handleChange}
            />
            {isError && error.email && (
              <p className="text-sm text-red-500">{error.email}</p>
            )}
          </div>

          <div>
            <div className="relative">
              <input
                id="newPassword"
                name="password"
                type={showPassword ? "text" : "password"}
                onChange={handleChange}
                placeholder="Enter your new password"
                className="w-full rounded-lg  p-4 pe-12 text-sm shadow-xs"
              />
              <button
                type="button"
                className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-gray-700"
                onClick={() => setShoPassword(!showPassword)}
              >
                {showPassword ? (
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
            {isError && error.password && (
              <p className="text-sm text-red-500">{error.password}</p>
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
            className="block w-full cursor-pointer rounded-lg  bg-primary px-5 py-3 text-sm font-medium text-light"
          >
            {isLoading ? <Spinner /> : "Sign up"}
          </button>
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm mt-2 space-y-2 sm:space-y-0">
            <p className="relative inline-block text-sm text-pribg-primary hover:text-third">
              Have account?
              <Link to={"/login"} className="underline" href="#">
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </FormContianer>
  );
}
