/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useSelector } from "react-redux";
import { selectUser } from "../../store/AuthSlice";

export default function Dashboard() {
  const { token } = useSelector(selectUser);
  const [stats, setStats] = useState({
    thisMonth: { users: 0, products: 0, orders: 0, sales: 0 ,visitors: 0 },
    lastMonth: { users: 0, products: 0, orders: 0, sales: 0,visitors: 0 },
  });

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACK_END_API}/api/stats`, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setStats(response.data);
      })
      .catch((error) => console.error("Error fetching stats", error));
  }, []);


  useEffect(() => {
    document.title = "Dashboard - BAZAAR";
  }, []);

  const calculateChange = (current, previous) => {
    if (previous === 0) return current > 0 ? "+∞%" : "0%";
    const change = ((current - previous) / previous) * 100;
    return `${change > 0 ? "+" : ""}${change.toFixed(2)}%`;
  };

  const data = [
    {
      name:"VISITORS",
      value: stats.thisMonth.visitors,
      change: calculateChange(stats.thisMonth.visitors, stats.lastMonth.visitors),

    },
    {
      name: "USERS",
      value: stats.thisMonth.users,
      change: calculateChange(stats.thisMonth.users, stats.lastMonth.users),
    },
    {
      name: "PRODUCTS",
      value: stats.thisMonth.products,
      change: calculateChange(stats.thisMonth.products, stats.lastMonth.products),
    },
    {
      name: "ORDERS",
      value: stats.thisMonth.orders,
      change: calculateChange(stats.thisMonth.orders, stats.lastMonth.orders),
    },
    {
      name: "SALES",
      value: stats.thisMonth.sales,
      change: calculateChange(stats.thisMonth.sales, stats.lastMonth.sales),
    },
  ];

  return (
    <div className="bg-secondary ">
      <div className=" flex flex-col min-h-screen space-y-5 p-10 bg-secondary">
        <div className="flex gap-2 flex-col md:flex-row">
          {data.map((item, index) => (
            <div key={index} className="p-5 rounded-lg shadow-2xl bg-light w-full h-full">
              <p className="text-center font-bold text-lg">{item.name}</p>
              <p className="text-center text-xl">{item.value}</p>
              <p className={`text-center text-sm ${item.change.includes("-") ? "text-red-500" : "text-green-500"}`}>
                {item.change}
              </p>
            </div>
          ))}
        </div>
        <div className="">
          <ResponsiveContainer style={{ background: "#fff",borderRadius:"8PX" }} width="100%" height={300}>
            <BarChart width={500} height={300} data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value, name, props) => [`${value} (${props.payload.change})`, name]} />
              <CartesianGrid strokeDasharray="3 3" />
              <Bar dataKey="value" fill="#3498db" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}