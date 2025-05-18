import moment from "moment";
import { useEffect, useState } from "react";
import { useGetAllOrdersQuery } from "../../store/Api/Admin/OrdersApi";
import SearchInputs from "../../components/ui/SearchInputs";
import Info from "../../components/common/Icons/Info";
import { Link } from "react-router-dom";

export default function Orders() {
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const { data: allOrders } = useGetAllOrdersQuery({
    page: currentPage,
    search,
    sort,
    per_page: 10,
  });
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    document.title = "Dashboard | Orders - BAZAAR";
    if (allOrders) {
      setOrders(allOrders.orders.data);
      setLastPage(allOrders.orders.last_page);
      setCurrentPage(allOrders.orders.current_page);
    }
  }, [allOrders]);
  const handalchangSearch = (search) => {
    setSearch(search);
  };

  return (
    <div className="min-h-screen p-5">
      <div className="overflow-x-auto">
        <SearchInputs onChangeInput={handalchangSearch} />
        <div className="flex justify-center mb-5">
          <form className="w-1/3">
            <select
              className="w-full rounded-lg outline-none py-3 px-4 cursor-pointer text-sm shadow-md transition-all hover:shadow-lg"
              style={{
                background: "#fff",
                color: "#364153",
                border: "1px solid #d4a373",
              }}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Order By</option>
              <option value="totale_price">Price</option>
              <option value="created_at">Date</option>
              <option value="email">Email</option>
            </select>
          </form>
        </div>

        <table
          className="min-w-full divide-y text-sm text-left shadow-2xl rounded"
   
        >
          <thead
            className="text-xs uppercase bg-secondary text-white"

          >
            <tr>
              <th scope="col" className="px-6 py-3">
                #
              </th>
              <th scope="col" className="px-6 py-3">
                User Email
              </th>
              <th className="px-4 py-2">User Name</th>
              <th scope="col" className="px-6 py-3">
                Total
              </th>
              <th scope="col" className="px-6 py-3">
                Date
              </th>
              <th scope="col" className="px-6 py-3">
                status
              </th>
              <th scope="col" className="px-6 py-3">
                Info
              </th>
              <th scope="col" className="px-6 py-3">
                City
              </th>
              <th scope="col" className="px-6 py-3">
                Address
              </th>
              <th scope="col" className="px-6 py-3">
                Phone Number
              </th>
              <th scope="col" className="px-6 py-3">
                ZIP
              </th>
            </tr>
          </thead>
          <tbody>
            {orders &&
              orders.map((order, index) => (
                <tr className="bg-white hover:bg-primary   hover:text-white transition"
                  key={index}
                >
                  <td className="px-6 py-3">{order.id}</td>
                  <td className="px-6 py-3">
                    {order.user ? order.user.email : "NotFound"}
                  </td>
                  <td className="px-6 py-3">
                    {order.user
                      ? order.user.first_name + " " + order.user.last_name
                      : "NotFound"}
                  </td>
                  <td className="px-6 py-3">{order.totale_price} MAD</td>
                  <td className="px-6 py-3">
                    {moment(order.updated_at).format("YYYY/MM/DD HH:mm:ss")}
                  </td>
                  <td className="px-6 py-3">{order.status}</td>
                  <td className="px-6 py-3">
                    <Link to={`/dashboard/order_info/${order.id}`}>
                      <Info className={"cursor-pointer text-xl"} />
                    </Link>
                  </td>
                  <td className="px-6 py-3">{order.city}</td>
                  <td className="px-6 py-3">{order.address}</td>
                  <td className="px-6 py-3">{order.phone_number}</td>
                  <td className="px-6 py-3">{order.zip}</td>
                </tr>
              ))}
          </tbody>
        </table>
        <div className="flex justify-center mt-4 space-x-2">
          <button
            className={`px-4 py-2 border rounded ${
              currentPage === 1
                ? "cursor-not-allowed"
                : ""
            }`}
            style={{
              background: currentPage === 1 ? "#f7f6f3" : "#364153",
              color: currentPage === 1 ? "#b0b0b0" : "#fff",
              borderColor: "#d4a373",
            }}
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span
            className="px-4 py-2 border"
            style={{
              background: "#f7f6f3",
              color: "#364153",
              borderColor: "#d4a373",
            }}
          >
            {currentPage} / {lastPage}
          </span>

          <button
            className={`px-4 py-2 border rounded ${
              currentPage === lastPage
                ? "cursor-not-allowed"
                : ""
            }`}
            style={{
              background: currentPage === lastPage ? "#f7f6f3" : "#364153",
              color: currentPage === lastPage ? "#b0b0b0" : "#fff",
              borderColor: "#d4a373",
            }}
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === lastPage}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
