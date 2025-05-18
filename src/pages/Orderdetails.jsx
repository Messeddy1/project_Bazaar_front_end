import { Link, useParams } from "react-router-dom";
import { useGetMyOrdersQuery } from "../store/Api/Admin/OrdersApi";
import { useEffect, useState } from "react";
import Spinner from "../components/ui/Spinner";
import moment from "moment";

export default function OrderDetails() {
  const { id } = useParams();
  const { data: myorder } = useGetMyOrdersQuery(id);
  const [myOrder, setMyOrder] = useState(null);

  useEffect(() => {
    if (myorder?.order) {
      setMyOrder(myorder.order);
    }
  }, [myorder]);

  if (!myOrder)
    return (
      <Spinner
        className="flex items-center justify-center h-screen"
        spinnerClassName="w-20 h-20"
      />
    );

  return (
    <div className="min-h-screen  py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Order Info Card */}
        <div className="bg-white/60 rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-2xl font-semibold text-gray-800">Order Details</h2>
          </div>
          
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Order Number</span>
                  <p className="text-lg font-medium text-gray-900">#{myOrder.id}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Customer</span>
                  <p className="text-lg font-medium text-gray-900">
                    {myOrder.user.first_name} {myOrder.user.last_name}
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Date Placed</span>
                  <p className="text-lg font-medium text-gray-900">
                    {moment(myOrder.created_at).format("MMMM D, YYYY")}
                  </p>
                  <p className="text-sm text-gray-500">
                    {moment(myOrder.created_at).format("h:mm A")}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Total Amount</span>
                  <p className="text-xl font-semibold text-primary">
                    {myOrder.totale_price} MAD
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items Section */}
          <div className="border-t border-gray-100">
            <div className="px-6 py-4">
              <h3 className="text-lg font-semibold text-gray-800">Order Items</h3>
            </div>
            
            <div className="divide-y divide-gray-100">
              {myOrder.order_items.map((item) => (
                <div key={item.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                <Link to={`/product/details/${item.product.id}`}>
                  <div className="flex flex-wrap md:flex-nowrap items-start gap-4">
                    {/* Product Info */}
                    <div className="flex-grow">
                      <h4 className="text-lg font-medium text-gray-900 mb-1">
                        {item.product.name}
                      </h4>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Quantity:</span>{" "}
                          <span className="font-medium text-gray-900">{item.quantity}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Price:</span>{" "}
                          <span className="font-medium text-gray-900">
                            {(item.price * item.quantity).toFixed(2)} MAD
                          </span>
                        </div>
                      </div>

                      {/* Product Attributes */}
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        {item.color && (
                          <div className="flex items-center">
                            <span className="text-sm text-gray-500 mr-2">Color:</span>
                            <span
                              className="w-6 h-6 rounded-full border-2 border-gray-200"
                              style={{ backgroundColor: item.color.hex_code }}
                              title={item.color.name}
                            ></span>
                          </div>
                        )}
                        
                        {item.size && (
                          <div className="flex items-center">
                            <span className="text-sm text-gray-500 mr-2">Size:</span>
                            <span className="font-medium text-gray-900">
                              {item.size.name}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
