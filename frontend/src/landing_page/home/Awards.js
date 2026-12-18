import React from 'react';
function Awards() {
    return (
       <div className='comtainer mt-5'>
        <div className='row'>
            <div className='col-6 p-5'>
                <img src='media/images/largestBroker (1).svg'/>

            </div>
            <div className='col-6 p-5 mt-3'>
                <h1> Largest stock broker in india</h1>
                <p className='mb-5'> 2+ million Zerodha clients contribute to over 15% of all volumes in india daily by trading and investment in:</p>
                <div className='row'>
                    <div className='col-6'>
                                        <ul>
                    <li>
                        <p>Future and options</p>
                    </li>
                     <li>
                        <p>Commodity derivatives </p>
                    </li>
                     <li>
                        <p>Currency derivatives </p>
                    </li>
                    
                </ul>
                    </div>
                     <div className='col-6'>
                                        <ul>
                    <li>
                        <p>Stock and PPOs</p>
                    </li>
                     <li>
                        <p>Direct mutual funds </p>
                    </li>
                     <li>
                        <p>Bonds and security </p>
                    </li>
                    
                </ul>
                     </div>

                </div>
                <img src='media/images/pressLogos (1).png' style={{width:"90%"}}/>

            </div>

        </div>
       </div>
      );
}

export default Awards;