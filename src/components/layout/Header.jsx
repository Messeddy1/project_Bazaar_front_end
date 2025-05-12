import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useLogoutMutation } from "../../store/Api/AuthApi";
import Button from "../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { removeToken, selectUser } from "../../store/AuthSlice";
import { toast } from "react-toastify";
import Chart from "../common/Icons/Chart";
import Profile from "../common/Icons/Profile";
import Heart from "../common/Icons/heart";
import AngleDown from "../common/Icons/AngleDown";
import CartShoping from "../common/Icons/CartShoping";
import { useGetcartlistQuery } from "../../store/Api/CartlistApi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: cart } = useGetcartlistQuery();
  const [cartlength, setcartlength] = useState(0);
  const [logout] = useLogoutMutation();
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const { user } = useSelector(selectUser);

  useEffect(() => {
    if (cart) {
      setcartlength(cart.cartItems.length);
    }
  }, [cart]);

  const Logout = async () => {
    try {
      await logout();

      dispatch(removeToken());
      navigation("/");
      toast.success("Logged out successfully");
    } catch (error) {
      toast.error("Logout failed. Please try again.");
    }
  };
  return (
    // inside Header() return

    <nav className="bg-secondary w-full py-2">
      <div className="max-w-screen flex flex-wrap items-center justify-between px-4 md:px-10">
        {/* Left: Logo and Toggle */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <NavLink
            to={"/"}
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="/src/assets/images/logo.webp"
              className="h-15"
              alt="Logo"
              loading="lazy"
            />
            <div className="flex flex-col justify-between items-start">
              <span className="font-bold text-xl text-light">BAZAAR</span>
              <span className="text-sm text-light font-bold">
                ARTISANAT MAROCAN
              </span>
            </div>
          </NavLink>

          {/* Toggle Button (Mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center p-2 ms-auto text-2xl text-primary rounded-lg md:hidden"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>

        {/* Right Section */}
        <div className="flex flex-col md:flex-row md:items-center md:space-x-6 w-full md:w-auto">
          <div
            className={`${
              isOpen ? "flex" : "hidden"
            } md:flex flex-col md:flex-row items-start md:items-center w-full md:w-auto`}
          >
            <ul className="flex flex-col md:flex-row md:space-x-6 w-full md:w-auto font-medium mt-2 md:mt-0">
              <li>
                <NavLink
                  to={"/"}
                  className={({ isActive }) =>
                    isActive
                      ? "block py-2 px-3 text-light bg-primary rounded-sm"
                      : "block py-2 px-3 text-primary hover:text-light hover:bg-primary rounded-sm"
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/store"}
                  className={({ isActive }) =>
                    isActive
                      ? "block py-2 px-3 text-light bg-primary rounded-sm"
                      : "block py-2 px-3 text-primary hover:text-light hover:bg-primary rounded-sm"
                  }
                >
                  Store
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/aboutus"}
                  className={({ isActive }) =>
                    isActive
                      ? "block py-2 px-3 text-light bg-primary rounded-sm"
                      : "block py-2 px-3 text-primary hover:text-light hover:bg-primary rounded-sm"
                  }
                >
                  About us
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/contactus"}
                  className={({ isActive }) =>
                    isActive
                      ? "block py-2 px-3 text-light bg-primary rounded-sm"
                      : "block py-2 px-3 text-primary hover:text-light hover:bg-primary rounded-sm"
                  }
                >
                  Contact us
                </NavLink>
              </li>

              {/* Show Get Started only if no user */}
              {!user && (
                <li>
                  <NavLink
                    to={"/login"}
                    className="text-light bg-primary  text-sm flex items-center  px-4 py-2 rounded-md"
                  >
                    Get started
                  </NavLink>
                </li>
              )}
            </ul>
            {user && (
              <div className="flex items-center mt-2 md:mt-0 space-x-4 ">
                <div className="group relative cursor-pointer">
                  <div className="flex items-center bg-primary px-4 py-2 rounded-md">
                    <span className="text-light text-sm me-1">
                      {user.first_name}
                    </span>
                    <AngleDown />
                  </div>
                  <ul className="invisible absolute z-50 w-45 flex-col bg-light text-dark py-2 px-4 shadow-2xl rounded-md group-hover:visible">
                    {user.role === "admin" && (
                      <li>
                        <Link
                          to={"/dashboard"}
                          className="block px-4 py-2 hover:bg-primary hover:text-light"
                        >
                          <Chart className="me-1" />
                          Dashboard
                        </Link>
                      </li>
                    )}
                    <li>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 hover:bg-primary hover:text-light"
                      >
                        <Profile className="me-1" />
                        Profile
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/wishlist"
                        className="block px-4 py-2 hover:bg-primary hover:text-light"
                      >
                        <Heart className="me-1" />
                        Favorites
                      </Link>
                    </li>
                    <li>
                      {" "}
                      <Button
                        type={"button"}
                        onClick={Logout}
                        text={"Log out"}
                        className="px-4 w-full cursor-pointer block py-2 rounded-sm bg-primary text-light text-sm"
                      />
                    </li>
                  </ul>
                </div>
                <Link to={"/cartlist"}>
                  <CartShoping
                    className={"text-2xl text-primary me-2 cursor-pointer"}
                    number={cartlength}
                  />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
