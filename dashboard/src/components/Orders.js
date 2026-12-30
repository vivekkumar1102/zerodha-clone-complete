import React from "react";
import { Link } from "react-router-dom";
import { readDemoOrders } from "../data/demoOrders";

const Orders = () => {
  const orders = readDemoOrders();
  if (orders.length) {
    return (
      <>
        <h3 className="title">Demo orders</h3>
        <div className="order-table">
          <table>
            <thead><tr><th>Instrument</th><th>Qty.</th><th>Price</th><th>Mode</th><th>Time</th></tr></thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}><td>{order.name}</td><td>{order.qty}</td><td>{order.price}</td><td>{order.mode}</td><td>{order.time}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  }
  return (
    <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders today</p>

        <Link to={"/"} className="btn">
          Get started
        </Link>
      </div>
    </div>
  );
};

export default Orders;
