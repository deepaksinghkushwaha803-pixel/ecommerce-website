import { useEffect, useState } from "react";
import api from "../services/api";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("bm_user"));

        if (!user || !user._id) {
          setLoading(false);
          return;
        }

        const response = await api.get(`/orders/${user._id}`);

        setOrders(response.data);
      } catch (error) {
        console.log("Orders Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <section className="orders-page">
      <h1>My Orders</h1>

      {loading ? (
        <p>Loading Orders...</p>
      ) : orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <h2>Order ID: {order._id}</h2>

            <p>
              <strong>Status:</strong> {order.status}
            </p>

            <p>
              <strong>Amount:</strong> ₹{order.amount}
            </p>

            <h3>Products:</h3>

            {order.products.map((item, index) => (
              <p key={index}>
                {item.name} × {item.quantity}
              </p>
            ))}
          </div>
        ))
      )}
    </section>
  );
};

export default Orders;