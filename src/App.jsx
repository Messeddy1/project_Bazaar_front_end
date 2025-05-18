import {  BrowserRouter as Router } from "react-router-dom";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";

import { useSelector } from "react-redux";
import { selectUser } from "./store/AuthSlice";

import AppRoutes from "./routes/AppRoute";
import { ToastContainer } from "react-toastify";


export default function App() {
  const { user } = useSelector(selectUser);

  return (
    <Router>
        <ToastContainer position="top-right" autoClose={2000} />
      <Header />
      <div className="bg-gradient-to-br from-primary to-secondary/80 md:container mx-auto">
        <AppRoutes user={user} />
      </div>
      <Footer />
    </Router>
  );
}
