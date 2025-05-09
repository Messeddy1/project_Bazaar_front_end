import { Link, useNavigate } from "react-router-dom";
import FormContianer from "../components/ui/FormContianer";
import { useEffect, useState } from "react";
import { useLoginMutation } from "../store/Api/AuthApi";
import { useDispatch, useSelector } from "react-redux";
import { selectUser, setUser } from "../store/AuthSlice";
import Spinner from "../components/ui/Spinner";
import { toast } from "react-toastify";

export default function Login() {
  const [form, setform] = useState({});
  const [error, setError] = useState(null);
  const navigation = useNavigate();
  const [login, { isError, isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
  const { user } = useSelector(selectUser);
  const [showPassword, setShowPassword] = useState(false);
  useEffect(() => {
    if (user) {
      navigation("/");
    }
  }, [user, navigation]);
  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(form).unwrap();
      dispatch(setUser(response));
      navigation("/");
      toast.success("Login successful");
    } catch (error) {
      setError(error.data.errors);
      toast.error("Login failed");
    }
  };

  return (
    <FormContianer>
      <div className="mx-auto bg-light p-6 rounded-md text-dark  max-w-2xl ">
        <h1 className="text-center text-2xl font-bold">
        Welcom back!
        </h1>
        <p className="text-center mt-2 text-lg font-medium ">
        Sign in to your account
      </p>
        <form
          onSubmit={handleSubmit}
          className="mt-6 mb-0 text-dark space-y-4 rounded-lg p-4 sm:p-6 lg:p-8 bg-light"
        >

          <div>
            <input
              onChange={handleChange}
              name="email"
              type="email"
              className="w-full rounded-lg  p-4 pe-12 text-sm shadow-xs"
              placeholder="Enter email"
            />
            {(isError && error.email) && <p className="text-sm text-red-500">{error.email}</p>}
          </div>

          <div>
            <div className="relative">
              <input
                onChange={handleChange}
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm your new password"
                        className="w-full rounded-lg  p-4 pe-12 text-sm shadow-xs"
              />
              <button
                type="button"
                className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-gray-700"
                onClick={() => setShowPassword(!showPassword)}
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
            {(isError && error.password )&& (
              <p className="text-sm text-red-500">{error.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="block w-full cursor-pointer rounded-lg  bg-primary px-5 py-3 text-sm font-medium text-light"
          >
            <span> {isLoading ? <Spinner /> : "Sign in"}</span>
          </button>
          <div className="flex justify-between items-center">
            <p className="relative inline-block text-sm text-dark hover:text-third">
              No account?
              <Link to={"/register"} className="underline">
                Sign up
              </Link>
            </p>

            <Link
              to={"/forget-password"}
              className="inline-block text-sm text-dark hover:text-third"
            >
              Forgot your password?
            </Link>
          </div>
        </form>
      </div>
    </FormContianer>
  );
}
