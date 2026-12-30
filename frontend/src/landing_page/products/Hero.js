import React from "react";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="row  text-center mt-5 p-5">
        <h2 >Zerodha Products</h2>
        <h4 className="text-muted mt-3 fs-4">Sleek, modern, and intuitive trading platforms</h4>
        <p className="mt-2 mb-5"> 
          Check out our{" "}
          <a href="/support" style={{ textDecoration: "none" }}>
            investment offerings
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
