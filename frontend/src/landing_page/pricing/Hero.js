import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h2>Charges</h2>
        <h4 className="text-muted mt-2 ">List of all charges and taxes</h4>
      </div>
      <div className="row mt-5 p-5">
        <div className="col-4 p-5">
          <img src="media/images/pricingEquity.svg" alt="Equity delivery pricing" />
          <h2 className="mt-3 text-center">Free equity delivery</h2>
          <p className="mt-4 text-center">
            All equity delivery investments (NSE, BSE),<br></br>are absolutely
            free — ₹ 0 brokerage.
          </p>
        </div>
        <div className="col-4 p-5">
          <img src="media/images/intradayTrades.svg" alt="Intraday trade pricing" />
          <h2 className="mt-3 text-center">Intraday and F&O trades
          </h2>
          <p className="mt-4 text-center">
          Flat ₹ 20 or 0.03% (whichever is lower) per<br></br> executed order on intraday trades across <br></br>equity, currency, and commodity trades.<br></br> Flat ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4 p-5">
          <img src="media/images/pricingEquity.svg" alt="Mutual fund pricing" />
          <h2 className="mt-3 text-center">Free direct MF</h2>
          <p className="mt-4 text-center">
          All direct mutual fund investments are<br></br> absolutely free — ₹ 0 commissions & DP <br></br>charges.


          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
