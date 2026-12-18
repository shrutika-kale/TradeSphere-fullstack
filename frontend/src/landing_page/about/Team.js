import React from 'react';
function Team() {
    return ( 
         <div className='container'>
        <div className='row p-5 mt-5 '>
            <h1 className=' text-center mt-5'>People</h1>
        </div>

 <div className='row p-5   text-center text-muted'>
           <div className='col-6 p-5'>
            <img src='media/images/shrutika.jpeg' style={{borderRadius:"100%" , width:"60%"}}/>
            <h4>
                Shrutika kale 
            </h4>
            <h6> Founder, CEO</h6>
           
           </div>
          <div className='col-6 p-5'>
           <p>Shrutika bootstrapped and founded Zerodha in 2010 to overcome the hurdles she faced during her decade long stint as a trader.</p> 
           <p>Today, Zerodha has changed the landscape of the Indian broking industry.</p>

<p>she is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).

Playing basketball is her zen.</p>

<p>Connect on Homepage <a href=''>/ TradingQnA</a> <a href=''> / Twitter </a></p>
          </div>
        </div>
       </div>
     );
}



export default Team;