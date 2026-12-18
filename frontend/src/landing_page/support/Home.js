import React from 'react';
function Home() {
    return (  
         <section className='container-fluid' id="supportHero">
        <div className=' p-5  ' id="supportWrapper">
            <h4>
                Support portal
            </h4>
            <a href=''>Track Tickets</a>
            </div>
             <div className='row p-5 '>
                <div className='col-6 p-5 '>
                <h1 className='fs-3'>Search for an browse help topics to create a ticket</h1>
           <input placeholder='Eg. how do i activate F&o'/><br/>
           <a href="" >track account opening </a>
           <a href="" >track segment activatation</a>
           <a href="" >intraday margin</a>
           <a href="" >Kite user </a>
           
            </div>
            <div className='col-6 p-5'>
                <h1 className='fs-3'> Featured</h1>
                <ol>
                    <li><a href=""> Current takeOvers and delisting</a></li>
                    <li> <a href="">Latest intraday leverages- MIS & CO</a></li>
                </ol>
               
            </div>
            </div>
            </section>
    );
}

export default Home;