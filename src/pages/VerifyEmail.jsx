import { useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectUser } from "../store/AuthSlice";
import { toast } from "react-toastify";

const VerifyEmail = () => {
  const { token } = useSelector(selectUser);
  const navigate = useNavigate();
  let url = useLocation();

  useEffect(() => {
    const value1 = url.search.split("=")[1];
    const value2 = url.search.split("=")[2];
    const value3 = url.search.split("=")[3];
    const fullUrl = `${value1}=${value2}=${value3}`;

    if (fullUrl) {
      try {
        axios.get(fullUrl, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        });
        toast.success("Email verified successfully");
        navigate("/");
      } catch (error) {
        toast.error("Email verification failed");
        navigate("/");
      }
    } else {
      toast.error("Invalid verification link");
      navigate("/");
    }
  }, [token, navigate, url.search]);
;
};

export default VerifyEmail;
