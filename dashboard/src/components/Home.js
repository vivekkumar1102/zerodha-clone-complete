import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  return (
    <>
      <div style={{ padding: "6px 16px", background: "#eef5ff", fontSize: "13px" }}>Demo dashboard · Sample market data</div>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
