import React from 'react';

function Stats() {
    return (
        <div className='container mt-5 mb-5'>
            <div className='row'>
                <div className='col-4 mb-5'>
                    <h3 className='mb-5'>Trust with confidence</h3>
                    <h5 className='mb-1'>Customer-first always</h5>
                    <p className='mb-5'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
                    <h5 className='mb-1'>No spam or gimmicks</h5>
                    <p className='mb-5'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    <h5 className='mb-1'>The Zerodha universe</h5>
                    <p className='mb-5'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    <h5 className='mb-1'>Do better with money</h5>
                    <p className='mb-5'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                </div>
                <div className='col-8 text-center mb-5'>
                    <img style={{width:"90%" , height:"90%"}} src="media\images\ecosystem.png" alt="ecosystem" /><br/>
                    <a style={{margin:"0 auto", textDecoration:"none"}} className='me-3 ' href="#">Explore our products &nbsp; <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <a className='ms-5 ' style={{textDecoration:"none"}} href="#">Try Kite demo &nbsp; <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Stats;