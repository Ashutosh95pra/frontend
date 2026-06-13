import React from 'react';

function Education() {
    return (
        <div className='container mb-5'>
            <div className='row '>
                <div className='col-4 mb-5'>
                    <img src="media/images/education.svg" alt="education image" style={{width:"105%"}}/>
                </div>
                <div className='col-2'></div>
                <div className='col-6 mb-5'>
                    <h1 className='fs-3 mb-4'>Free and open market education</h1>
                    <p className='mb-4'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a className='mt-3 mb-3' href="#">Varsity <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <p className='mt-4 mb-4'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href="#">TradingQ&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Education;