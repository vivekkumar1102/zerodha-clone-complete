import React from 'react';


function Universe() {
    return ( 
       <div className='container'>
        <div className='row text-center mt-5'>
            <h3>The Zerodha Universe</h3>
            <p className='text-center mt-2'>Extend your trading and investment experience even further with our partner platforms</p>
            <div className='col-4 p-3 mt-5'>
               <div> <img src="media/images/zerodhaFundhouse.png" alt="Zerodha Fund House" style={{width:"200px",height:"75px"}}/>
                <p className='text-small text-muted'>Our asset management venture
that is creating simple and transparent index
funds to help you save for your goals.</p></div>
                <div><img src="media/images/streakLogo.png" alt="Streak" className='mt-5' style={{width:"200px",height:"75px"}}/>
                <p className='text-small text-muted'></p></div>
            </div>
            <div className='col-4 p-3 mt-5'>
               <div> <img src="media/images/sensibullLogo.svg" alt="Sensibull" style={{width:"200px",height:"75px"}}/>
                <p className='text-small text-muted '>Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more.
</p></div>
                <div><img src="media/images/smallcaseLogo.png" alt="Smallcase" className='mt-5'style={{width:"200px",height:"75px"}}/>
                <p className='text-small text-muted'></p></div>
            </div>
            <div className='col-4 p-3 mt-5'>
                <div className='row'><img src="media/images/goldenpiLogo.png" alt="GoldenPi" style={{width:"200px",height:"75px"}}/>
                <p className='text-small text-muted'>Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.
</p></div>
                <div className='row'><img src="media/images/dittoLogo.png" alt="Ditto" className='mt-5'style={{width:"200px",height:"75px"}}/>
                <p className='text-small text-muted'></p></div>
            </div>
            
            <button className='p-2 btn btn-primary fs-5 mt-5 mb-5' style={{width:"20%", margin: "0 auto"}}>Signup Now</button>
        </div>
       </div>
     );
}

export default Universe;
