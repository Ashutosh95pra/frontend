import React from 'react';

function Award() {
    return (
        <div className='container mt-5 mb-5'>
            <div className='row'>
                <div className='col-6'>
                    <img src="media/images/largestBroker.svg" alt="award" />
                </div>
                <div className='col-6 mt-5'>
                    <h1>Largest stock broker in India</h1>
                    <p>1.5+ Crore Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className='row mt-5'>
                        <div className='col-6'>
                            <ul>
                            <li className='mb-4'>Futures and Options</li>
                            <li className='mb-4'>Commodity derivatives</li>
                            <li className='mb-4'>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                            <li className='mb-4'>Stocks & IPOs</li>
                            <li className='mb-4'>Direct mutual funds</li>
                            <li className='mb-4'>Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                    </div>
                    <img className='mt-0 mb-5' src="media/images/pressLogos.png" alt="press logo" style={{width:"90%"}}/>
                </div>
            </div>
        </div>
    );
}

export default Award;