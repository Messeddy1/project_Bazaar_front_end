import { useParams } from "react-router-dom";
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
    <div className="min-h-screen p-4 mb-4 lg:mx-50">
      {/* Order Info */}
      <div className=" bg-light shadow-2xl rounded-md p-6">
        <h2 className="text-xl font-bold text-dark">Order Details</h2>
        <div className="p-6">
          <p className="text-primary">
            {" "}
            <span className="text-dark font-bold"> Order Number:</span>{" "}
            {myOrder.id}
          </p>
          <p className="text-primary">
            <span className="text-dark font-bold"> User:</span>{" "}
            {myOrder.user.first_name} {myOrder.user.last_name}
          </p>
          <p className="text-primary">
            <span className="text-dark font-bold"> Date:</span>{" "}
            {moment(myOrder.created_at).format("YYYY/MM/DD - HH:mm")}
          </p>
          <p className="text-primary font-semibold">
            <span className="text-dark font-bold"> Total:</span>{" "}
            {myOrder.totale_price} MAD
          </p>
        </div>

        {/* Order Items */}
        <h3 className="text-lg font-bold mb-2">Order Items</h3>
        <div className=" ">
          {myOrder.order_items.map((item) => (
            <div key={item.id} className="p-2">
              {/* Product Name */}
              <h4 className="text-lg text-dark font-semibold">
                {item.product.name}
              </h4>

              {/* Quantity & Price */}
              <p className="text-primary">
                <span className="text-dark font-bold"> Quantity: </span>{" "}
                <span className="font-bold">{item.quantity}</span>
              </p>
              <p className="text-primary">
                <span className="text-dark font-bold"> Price:</span>{" "}
                <span className="font-semibold">
                  {(item.price * item.quantity).toFixed(2)} MAD
                </span>
              </p>

              {/* Color Ball */}
              {item.color && (
                <div className="flex items-center mt-2">
                  <span className="text-primary mr-2">
                    {" "}
                    <span className="text-dark font-bold"> Color:</span>{" "}
                  </span>
                  <span
                    style={{
                      backgroundColor: item.color.hex_code,
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      border: "2px solid #D4A373",
                    }}
                  ></span>
                </div>
              )}

              {/* Size */}
              {item.size && (
                <p className="text-primary mt-1">
                  <span className="text-dark font-bold"> Size:</span>{" "}
                  <span className="font-semibold">{item.size.name}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
