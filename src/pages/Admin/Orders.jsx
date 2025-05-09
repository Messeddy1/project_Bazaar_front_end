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
      <div className=" overflow-x-auto">
        <SearchInputs onChangeInput={handalchangSearch} />
        <form className="mb-5 w-50 ">
          <select
            className="w-full rounded-lg outline-0 py-4 px-2   cursor-pointer bg-light text-sm shadow-xs"
            name="sort"
            id="sort"
            onChange={(e) => setSort(e.target.value)}
          >
            <option selected>Order By</option>
            <option value="totale_price">Price</option>
            <option value="created_at">Date</option>
            <option value="email">Email</option>
          </select>
        </form>

        <table className="min-w-full divide-y text-sm text-left text-primary">
          <thead className="text-xs text-third uppercase bg-secondary">
            <tr>
              <th scope="col" className="px-6 py-3">
                #
              </th>
              <th scope="col" className="px-6 py-3">
                User Email
              </th>
              <th className=" px-4 py-2">User Name</th>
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
                <tr key={index} className="text-primary bg-secondary">
                  <td className="px-6 py-3">{order.id}</td>
                  <td className="px-6 py-3">{order.user.email}</td>
                  <td className="px-6 py-3">{order.user.first_name} {order.user.last_name}</td>  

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
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-500 text-white"
            }`}
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span className="px-4 py-2 border bg-gray-100">
            {currentPage} / {lastPage}
          </span>

          <button
            className={`px-4 py-2 border rounded ${
              currentPage === lastPage
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-500 text-white"
            }`}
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
