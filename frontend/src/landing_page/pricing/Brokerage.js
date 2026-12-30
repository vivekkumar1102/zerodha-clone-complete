import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className=" row mt-5 text-center border-top mb-5">
        <div className="col-6 p-4 mt-5">
          <a href="/support" style={{ textDecoration: "none" }}>
            <h3 className="fs-5">Brokerage calculator</h3>
          </a>

          <ul style={{textAlign:"left" , lineHeight:"1.8", fontSize:"14px"}} className="mt-5 text-muted" >
            <li>
              Call & Trade and RMS auto-squareoff:Additional charges of *50 +GST
              per order.
            </li>

            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              220 per contract note.
            </li>
            <li>Courier charges apply.</li>
            <li>
              For NRI account (non-PIS), 0.5% or 7100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or &200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged 40 per executed order instead of 720 per executed order.
            </li>
          </ul>
        </div>
        <div className="col-6 p-4 mt-5">
          <a href="/support" style={{ textDecoration: "none" }}>
            <h3 className="fs-5">List of charges</h3>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
