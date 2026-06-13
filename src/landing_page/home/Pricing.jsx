import React from 'react';

function Pricing() {
    return (
        <div className='container mb-5'>
            <div className='row mb-5'>
                <div className='col-5 p-3 '>
                    <h1>Unbeatable pricing</h1>
                    <p className='mt-4'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href="#" style={{textDecoration:"none"}}>See pricing <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className='col-7 '>
                    <div className='row mt-3 mb-5'>
                        <div className='col-4'>
                            <img src="media/images/pricingMF.svg" alt="price" style={{width:"80%"}} />
                            <p className=''>Free account opening</p>
                        </div>
                        <div className='col-4'>
                            <img src="media/images/pricingEquity.svg" alt="price" style={{width:"80%"}} />
                            <p className=''>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className='col-4'>
                            <img src="media/images/intradayTrades.svg" alt="price" style={{width:"80%"}} />
                            <p className=''>Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;