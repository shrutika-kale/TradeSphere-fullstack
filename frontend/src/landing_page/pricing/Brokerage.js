import React from 'react';
function Brokerage() {
    return (  
        <div className='container '>
      

 

          
         <div className='row p-5 mt-5 text-center border-bottom'>
            
             <div className='col-8 p-5'>
               <a href='' style={{textDecoration:"none"}}> <h3 className='fs-4'>Brokerage</h3></a>
               <p className='text-samll text-muted'>0.15% of the intrinsic value on options that are bought and exercised</p>
               <br/>
               <p className='text-samll text-muted'>18% on (brokerage + SEBI charges + transaction charges)</p>
               <br/>
               <p className='text-samll text-muted'>NSE: 0.03553% (on premium)
BSE: 0.0325% (on premium)</p>
               <p className='text-samll text-muted'>₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.</p>
               
             </div>
              <div className='col-4 p-5'>
               <a href='' style={{textDecoration:"none"}}> <h3 className='fs-4'>List of prices </h3></a>
               
              </div>
         </div>
         
        </div>
       
    );
}

export default Brokerage;