import React from 'react';
function Education() {
    return ( 
         <div className='container mt-5'>
        <div className='row'> 
           
           <div className='col-6'>
            <img src='media/images/education (1).svg' style={{width:"70%"}}/>

           </div>
         
           <div className='col-6'>
            <div className='row'>
               <h1 className='mb-3'> Free and open market education </h1>
               <p className='text-muted mt-5'> Versity, the largest online stack market education book in the world covering Everything from the basics to advanced trading.</p>
               <a href='' style={{textDecoration:"none"}}> Versity</a>
            <br/>
           
               <p className='text-muted'>Trading Q&A , the most active trading investment community in india for all your market related queries.</p>
               <a href='' style={{textDecoration:"none"}}> Trading Q&A</a>
            


                </div>

            </div>
           </div>
        </div>

      
     );
}

export default Education;