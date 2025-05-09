import { Fragment, lazy, useEffect, useState } from "react";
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
    <nav className="bg-secondary w-full py-2 ">
      <div className="max-w-screen flex flex-wrap items-center justify-between px-10">
        <NavLink
          to={"/"}
          className="flex items-center space-x-3 mb-3 md:mb-0 lg:mb-0 rtl:space-x-reverse"
        >
          <img
            src="/src/assets/images/logo.webp"
            className="h-15"
            alt="Flowbite Logo"
            loading={lazy}
          />
          <div className="flex flex-col justify-between items-start">
            <span className="font-bold text-xl text-light">BAZAAR</span>
            <span className="text-sm text-light font-bold">
              ARTISANAT MAROCAN
            </span>
          </div>
        </NavLink>

        <div className="flex  md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          {!user ? (
            <Fragment>
              <NavLink
                to={"/login"}
                className="text-light cursor-pointer bg-primary hover:bg-third rounded-sm text-sm  px-4 py-2 text-center"
              >
                Login
              </NavLink>
              <NavLink
                to={"/register"}
                className="text-light cursor-pointer ms-2 bg-primary hover:bg-third rounded-sm text-sm px-4 py-2 text-center"
              >
                Register
              </NavLink>
            </Fragment>
          ) : (
            <div className="flex space-x-1  items-center">
              <Link to={"/cartlist"}>
                <CartShoping
                  className={"text-2xl text-primary me-4 cursor-pointer"}
                  number={cartlength}
                />
              </Link>
              <div className="group w-full relative cursor-pointer py-2">
                <div className="flex items-center justify-between space-x-5 rounded-lg bg-primary mt-0 px-4">
                  <a className="menu-hover flex items-center gap-1 text-sm px-2 py-2.5 font-medium text-light">
                    {user && user.first_name}
                    <AngleDown />
                  </a>
                </div>
                <ul className="invisible   absolute z-50 flex w-45 flex-col bg-light py-2 px-4 text-dark shadow-2xl rounded-md group-hover:visible">
                  {user.role == "admin" && (
                    <li className="min-w-full ">
                      <Link
                        to={"/dashboard"}
                        className="block px-4 py-2 hover:bg-primary hover:text-light "
                      >
                        <span className="me-1">
                          <Chart />
                        </span>{" "}
                        Dashboard
                      </Link>
                    </li>
                  )}
                  <li className="min-w-full ">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-primary hover:text-light "
                    >
                      <span className="me-1">
                        <Profile />
                      </span>{" "}
                      Profile
                    </Link>
                  </li>

                  <li className="min-w-full ">
                    <Link
                      to="/wishlist"
                      className="block px-4 py-2 hover:bg-primary hover:text-light "
                    >
                      <span className="me-1">
                        <Heart />
                      </span>
                      Favorites
                    </Link>
                  </li>
                </ul>
              </div>
              <Button
                type={"button"}
                onClick={Logout}
                text={"Log out"}
                className={
                  "w-full  px-4 py-2 rounded-sm bg-primary text-light text-center  cursor-pointer"
                }
              />
            </div>
          )}

          {/* Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-2xl text-primary rounded-lg md:hidden hover:bg-secondary"
          >
            <span className="sr-only">Open main menu</span>
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>

        {/* Navbar Menu */}
        <div
          className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${
            isOpen ? "flex" : "hidden"
          }`}
        >
          <ul className="flex  w-full flex-col p-4 mt-4 font-medium border border-secondary rounded-lg bg-secondary md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-secondary">
            <li>
              <NavLink
                to={"/"}
                className={({ isActive }) =>
                  isActive
                    ? "block py-2 px-3 hover:bg-primary hover:text-light text-light bg-primary rounded-sm md:bg-primary md:text-light md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-light text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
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
                    ? "block py-2 px-3 hover:bg-primary hover:text-light text-light bg-primary rounded-sm md:bg-primary md:text-light md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-light text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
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
                    ? "block py-2 px-3 hover:bg-primary hover:text-light text-light bg-primary rounded-sm md:bg-primary md:text-light md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-light text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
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
                    ? "block py-2 px-3 hover:bg-primary hover:text-light text-light bg-primary rounded-sm md:bg-primary md:text-light md:py-1 md:px-2"
                    : "block py-2 px-3 hover:bg-primary hover:text-light text-primary bg-transparent rounded-sm md:bg-transparent md:py-1 md:px-2"
                }
              >
                Contact us
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
