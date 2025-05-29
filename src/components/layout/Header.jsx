import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useLogoutMutation } from "../../store/Api/AuthApi";
import Button from "../ui/Button";
import logo from "/src/assets/images/logo.webp";
import { useDispatch, useSelector } from "react-redux";
import { removeToken, selectUser } from "../../store/AuthSlice";
import { toast } from "react-toastify";
import Chart from "../common/Icons/Chart";
import Profile from "../common/Icons/Profile";
import AngleDown from "../common/Icons/AngleDown";
import CartShoping from "../common/Icons/CartShoping";
import { useGetcartlistQuery } from "../../store/Api/CartlistApi";
import Heart from "../common/Icons/Heart";

export default function Header() {
  const { user } = useSelector(selectUser);
  const [isOpen, setIsOpen] = useState(false);
  const { data: cart } = useGetcartlistQuery(undefined, {
    skip: !user,
  });
  const [open, setOpen] = useState(false);
  const [cartlength, setcartlength] = useState(0);
  const [logout] = useLogoutMutation();
  const dispatch = useDispatch();
  const navigation = useNavigate();

  const toggleMenu = () => {
    setOpen((prev) => !prev);
  };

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
      console.log(error);
    }
  };
  return (
    // inside Header() return

    <nav className="bg-gradient-to-r from-primary via-secondary to-primary shadow-lg w-full py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between px-4 md:px-10">
        {/* Left: Logo and Toggle */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <NavLink
            to={"/"}
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src={logo}
              className="h-14 w-14 rounded-full shadow-md border-2 border-primary object-cover"
              alt="Logo"
              loading="lazy"
            />
            <div className="flex flex-col justify-between items-start">
              <span className="font-extrabold text-2xl text-light tracking-wider drop-shadow">
                BAZAAR
              </span>
              <span className="text-xs text-light font-semibold tracking-widest">
                ARTISANAT MAROCAN
              </span>
            </div>
          </NavLink>

          {/* Toggle Button (Mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center p-2 ms-auto text-2xl text-secondary rounded-lg md:hidden hover:bg-primary transition"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>

        {/* Right Section */}
        <div className="flex flex-col md:flex-row md:items-center md:space-x-8 w-full md:w-auto">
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
                      ? "block py-2 px-4 text-light bg-primary rounded-full shadow transition"
                      : "block py-2 px-4 text-primary hover:text-light hover:bg-primary rounded-full transition"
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
                      ? "block py-2 px-4 text-light bg-primary rounded-full shadow transition"
                      : "block py-2 px-4 text-primary hover:text-light hover:bg-primary rounded-full transition"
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
                      ? "block py-2 px-4 text-light bg-primary rounded-full shadow transition"
                      : "block py-2 px-4 text-primary hover:text-light hover:bg-primary rounded-full transition"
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
                      ? "block py-2 px-4 text-light bg-primary rounded-full shadow transition"
                      : "block py-2 px-4 text-primary hover:text-light hover:bg-primary rounded-full transition"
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
                    className="text-light bg-gradient-to-r from-primary to-secondary text-sm flex items-center px-6 py-2 rounded-full shadow font-semibold hover:scale-105 transition"
                  >
                    Get started
                  </NavLink>
                </li>
              )}
            </ul>
            {user && (
              <div className="flex items-center mt-3 md:mt-0 space-x-4">
                <div className="relative cursor-pointer">
                  <div
                    onClick={toggleMenu}
                    className="flex items-center bg-primary px-5 py-2 rounded-full shadow hover:bg-secondary transition"
                  >
                    <span className="text-light text-sm me-2 font-semibold capitalize">
                      {user.first_name}
                    </span>
                    <AngleDown />
                  </div>

                  {open && (
                    <ul className="absolute z-50 w-52 flex-col bg-light text-dark py-3 px-2 shadow-2xl rounded-xl mt-2 transition-all duration-200">
                      {user.role === "admin" && (
                        <li>
                          <Link
                            to={"/dashboard"}
                            className="flex items-center px-4 py-2 rounded-lg hover:bg-primary hover:text-light transition"
                          >
                            <Chart className="me-2" />
                            Dashboard
                          </Link>
                        </li>
                      )}
                      <li>
                        <Link
                          to="/profile"
                          className="flex items-center px-4 py-2 rounded-lg hover:bg-primary hover:text-light transition"
                        >
                          <Profile className="me-2" />
                          Profile
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/wishlist"
                          className="flex items-center px-4 py-2 rounded-lg hover:bg-primary hover:text-light transition"
                        >
                          <Heart className="me-2" />
                          Favorites
                        </Link>
                      </li>
                      <li>
                        <Button
                          type={"button"}
                          onClick={Logout}
                          text={"Log out"}
                          className="px-4 w-full cursor-pointer block py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-light text-sm mt-2 hover:scale-105 transition"
                        />
                      </li>
                    </ul>
                  )}
                </div>

                <Link to={"/cartlist"}>
                  <CartShoping
                    className="text-3xl text-primary me-2 cursor-pointer hover:text-secondary transition"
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
