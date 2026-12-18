import React from 'react';
function Stats() {
    return ( 
       <div className='container p-5'>
        <div className='row p-5'>
            <div className='col-6 p-5'>
                <h1 className='fs-2 mb-5'>Trust with confidence</h1>
                <br/>
                <h2 className='fs-4'>Customer-first always</h2>
                <p className='text-muted'>Thats why 1.3+ crore Customer trust Zerodha with 3.5+ lakh crores worth of equality investment.</p>
                  <br/>
                <h2 className='fs-4'>No spam or gimmicks</h2>
                <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                  <br/>
                <h2 className='fs-4'>The Zerodha universe</h2>
                <p className='text-muted'>Not just an app, but a whole ecosystem. Our investment in 30+ fintech startups offers you tailored services specific to  your needs.</p>
                 <br/>
                <h2 className='fs-4'>Do better with money</h2>
                <p className='text-muted'>With initiatives like Nudes and kills Switch, we dont just facilates transactions , but activetly help you do better with your money</p>
            </div>
            <div className='col-6 '>
                <img src='media/images/ecosystem (1).png'style={{width:"95%"}}/>
            </div>
            <div className='text-center'>
                <a href='' mx-5 style={{textDecoration:"none"}} >Explore more projects <i class="fa-solid fa-arrow-right"></i>

 </a>
 <br/>
                 <a href=''  style={{textDecoration:"none"}}>Try kite </a>
            </div>

        </div>
       </div>
     );
}

export default Stats;