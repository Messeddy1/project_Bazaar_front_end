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
import { toast } from "react-toastify";

export default function Dashboard() {
  const { token } = useSelector(selectUser);
  const [stats, setStats] = useState({
    thisMonth: { users: 0, products: 0, orders: 0, sales: 0, visitors: 0 },
    lastMonth: { users: 0, products: 0, orders: 0, sales: 0, visitors: 0 },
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
      .catch((error) => toast.error("Error fetching stats", error));
  }, [token]);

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
      name: "VISITORS",
      value: stats.thisMonth.visitors,
      change: calculateChange(
        stats.thisMonth.visitors,
        stats.lastMonth.visitors
      ),
    },
    {
      name: "USERS",
      value: stats.thisMonth.users,
      change: calculateChange(stats.thisMonth.users, stats.lastMonth.users),
    },
    {
      name: "PRODUCTS",
      value: stats.thisMonth.products,
      change: calculateChange(
        stats.thisMonth.products,
        stats.lastMonth.products
      ),
    },
    {
      name: "ORDERS",
      value: stats.thisMonth.orders,
      change: calculateChange(stats.thisMonth.orders, stats.lastMonth.orders),
    },
  ];
  const sales = {
    name: "SALES",
    value: stats.thisMonth.sales,
    change: calculateChange(stats.thisMonth.sales, stats.lastMonth.sales),
  };

  return (
    <div className=" min-h-screen py-6 px-2 md:px-10">
      <div className="flex flex-col space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-4 rounded-xl shadow-lg bg-light transition-transform hover:scale-105"
            >
              <p className="font-semibold text-base md:text-lg text-gray-700">{item.name}</p>
              <p className="text-2xl md:text-3xl font-bold text-primary">{item.value}</p>
              <p
                className={`text-sm md:text-base font-medium ${
                  item.change.includes("-") ? "text-red-500" : "text-green-600"
                }`}
              >
                {item.change}
              </p>
            </div>
          ))}
          <div className="flex flex-col items-center justify-center p-4 rounded-xl shadow-lg bg-light transition-transform hover:scale-105">
            <p className="font-semibold text-base md:text-lg text-gray-700">SALES</p>
            <p className="text-2xl md:text-3xl font-bold text-primary">{sales.value} DH</p>
            <p
              className={`text-sm md:text-base font-medium ${
                sales.change.includes("-") ? "text-red-500" : "text-green-600"
              }`}
            >
              {sales.change}
            </p>
          </div>
        </div>
        {/* Chart */}
        <div className="w-full bg-light rounded-xl shadow-lg p-4">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value, name, props) => [
                  `${value} (${props.payload.change})`,
                  name,
                ]}
              />
              <Bar dataKey="value" fill="#3498db" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
