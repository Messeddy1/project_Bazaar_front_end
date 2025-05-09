import { useEffect, useState } from "react";
import Spinner from "../components/ui/Spinner";
import Button from "../components/ui/Button";
import {
  useDeleteProfileMutation,
  useGetUserQuery,
  useUpdatePasswordMutation,
  useUpdateNameMutation,
  useVerifyEmailMutation,
} from "../store/Api/UserApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { removeToken } from "../store/AuthSlice";
import { useDispatch } from "react-redux";
import ModalConfirmation from "../components/ui/ModalConfirmation";

export default function Profile() {
  const dispatch = useDispatch();
  const { data: user, isFetching, refetch } = useGetUserQuery();
  const [updateName, { isLoading: nameLoading }] = useUpdateNameMutation();
  const [updatePassword, { error: passwordError, isLoading: passwordLoading }] =
    useUpdatePasswordMutation();
  const [deleteProfile] = useDeleteProfileMutation();
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState({});
  const [name, setName] = useState({});
  const [password, setPassword] = useState({});
  const [openModal, setOpenModal] = useState(false);
  const [selectUserId, setSelectUserId] = useState(null);
  const [verifyEmail, { isLoading: verifyEmailLoading }] =
    useVerifyEmailMutation();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  useEffect(() => {
    document.title = "Profile - BAZAAR";
    if (user) {
      setUserInfo(user);
      setName({
        first_name: user.first_name,
        last_name: user.last_name,
        id: user.id,
      });
      setPassword({
        password: "",
        password_confirmation: "",
        id: user.id,
      });
    }
  }, [user]);

  const onClose = () => {
    setOpenModal(false);
  };
  const deleteUser = (id) => {
    setOpenModal(true);
    setSelectUserId(id);
  };

  const handleChangename = (e) => {
    setName({ ...name, [e.target.name]: e.target.value });
  };
  const handleChangePassword = (e) => {
    setPassword((prev) => ({
      ...prev,
      ...password,
      [e.target.name]: e.target.value,
    }));
  };
  const handleSubmitName = async (e) => {
    e.preventDefault();
    try {
      const resp = await updateName(name).unwrap();
      await refetch();
      toast.success(resp.message);
    } catch (error) {
      toast.error(error.message);
    }
  };
  const handleSubmitPassword = async (e) => {
    e.preventDefault();
    if (!password.password) {
      toast.error("Password is required");
      return;
    }
    try {
      const resp = await updatePassword(password).unwrap();
      await refetch();
      toast.success(resp.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handaleDeleteProfile = async () => {
    if (selectUserId) {
      try {
        await deleteProfile(selectUserId).unwrap();
        dispatch(removeToken());
        toast.success("Profile deleted successfully");
        navigate("/");
      } catch (e) {
        toast.error(e.message);
      }
    } else {
      return;
    }
  };
  const handaleVeifyEmail = async () => {
    if (userInfo.email_verified_at === null) {
      await verifyEmail();
      toast.success("Email verification sent successfully");
    } else {
      toast.info("Email already verified");
    }
  };
  if (isFetching)
    return (
      <Spinner
        className={"flex items-center justify-center h-screen "}
        spinnerClassName={"w-20 h-20"}
      />
    );

  return (
    <div className="grid gap-8 md:grid-cols-2 p-6">
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        {/* Card Header */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Update Password</h2>
          <p className="text-sm text-gray-500 mt-1">
            Validate your email and change your password.
          </p>
        </div>

        <form onSubmit={handleSubmitPassword}>
          {/* Card Content */}
          <div className="p-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <div className="space-y-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={userInfo.email}
                    readOnly
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-gray-100 text-gray-500"
                  />
                  {userInfo.email_verified_at !== null ? (
                    <p className="text-sm text-green-600 flex items-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      Your email is verified and cannot be changed
                    </p>
                  ) : (
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-yellow-600">
                        Your email is not verified
                      </p>
                      <button
                        type="button"
                        className={`px-3 py-1 text-sm border border-gray-300 rounded-md ${
                          verifyEmailLoading
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-white hover:bg-gray-50 text-gray-700"
                        }`}
                        onClick={handaleVeifyEmail}
                        disabled={verifyEmailLoading}
                      >
                        {verifyEmailLoading ? "Sending..." : "Verify Email"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-medium text-gray-700"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="newPassword"
                    name="password"
                    type={showNewPassword ? "text" : "password"}
                    value={password.password}
                    onChange={handleChangePassword}
                    placeholder="Enter your new password"
                    className="w-full rounded-lg  p-4 pe-12 text-sm shadow-xs"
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
                {passwordError &&
                  passwordError.data.errors &&
                  passwordError.data.errors.password && (
                    <span className="text-red-500 text-sm">
                      {passwordError.data.errors.password[0]}
                    </span>
                  )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700"
                >
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="password_confirmation"
                    type={showConfirmPassword ? "text" : "password"}
                    value={password.password_confirmation}
                    onChange={handleChangePassword}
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
            </div>
          </div>

          {/* Card Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
            <button
              type="submit"
              disabled={passwordLoading}
              className={`px-4 py-2 cursor-pointer rounded-md w-full text-white font-medium ${
                passwordLoading
                  ? "bg-[#EBD3B7] cursor-not-allowed"
                  : "bg-primary hover:bg-[#EBD3B7]"
              }`}
            >
              {passwordLoading ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        {/* Card Header */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Update Name</h2>
          <p className="text-sm text-gray-500 mt-1">
            Change your display name visible to other users.
          </p>
        </div>
        <form onSubmit={handleSubmitName}>
          {/* Card Content */}
          <div className="p-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  First Name
                </label>
                <input
                  id="first_name"
                  name="first_name"
                  value={name.first_name}
                  onChange={(e) => handleChangename(e)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg  p-4 pe-12 text-sm shadow-xs"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700"
                >
                  Last Name
                </label>
                <input
                  id="last_name"
                  name="last_name"
                  value={name.last_name}
                  onChange={(e) => handleChangename(e)}
                  placeholder="Enter your last name"
                  className="w-full rounded-lg  p-4 pe-12 text-sm shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="px-6 py-4 bg-gray-50 gap-2 border-gray-200 flex justify-end">
            <button
              type="submit"
              disabled={nameLoading}
              className={`px-4 py-2 rounded-md w-full cursor-pointer text-white font-medium ${
                nameLoading
                  ? "bg-[#EBD3B7] cursor-not-allowed"
                  : "bg-primary hover:bg-[#EBD3B7]"
              }`}
            >
              {nameLoading ? "Updating..." : "Update Name"}
            </button>
            <Button
              text={"Delete Profile"}
              type="button"
              onClick={() => deleteUser(userInfo.id)}
              className="block w-full cursor-pointer rounded-lg  bg-primary  px-5 py-3 text-sm font-medium text-light"
            />
          </div>
        </form>
      </div>
      <ModalConfirmation
        isOpen={openModal}
        onClose={onClose}
        onConfirm={handaleDeleteProfile}
        name={selectUserId ? selectUserId : ""}
      />
    </div>
  );
}
