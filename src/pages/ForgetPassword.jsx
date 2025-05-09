import { useState } from "react";
import Button from "../components/ui/Button";
import FormContianer from "../components/ui/FormContianer";
import { useForgetPasswordMutation } from "../store/Api/UserApi";
import Spinner from "../components/ui/Spinner";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
// import Spinner from "../components/ui/Spinner";

export default function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [emailError, setEmailError] = useState(null);
  const [forgetPassword, { isLoading }] = useForgetPasswordMutation();
  const navigate = useNavigate();
  const handleChangeEmail = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address");
      return;
    }
    try {
      const res = await forgetPassword(email);
      setEmailError(res.data);
      toast.success("Check your email for the reset link");
      navigate("/");
    } catch (error) {
      console.log(error);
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
            Enter your email
          </p>

          <div>
            <input
              onChange={(e) => handleChangeEmail(e)}
              type="email"
              name="email"
              className="w-full rounded-lg border-light p-4 pe-12 text-sm shadow-xs"
              placeholder="Enter your email"
            />

            {emailError && (
              <p className="text-sm text-red-500">{emailError.error[0]}</p>
            )}
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>

          <Button
            text={isLoading ? <Spinner /> : "Reset the password"}
            type="submit"
            className="block w-full cursor-pointer rounded-lg  bg-primary px-5 py-3 text-sm font-medium text-light"
          />
        </form>
      </div>
    </FormContianer>
  );
}
