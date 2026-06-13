import React from 'react';

function Brokerage() {
    return (
        <div className='container mt-5'>
            <div className='row p-5'>
                <div className='col-8 '>
                    <h3 className='text-center fs-5 mb-4'><a href="" style={{textDecoration:"none"}}>Brokerage Calculater</a></h3>
                    <ul style={{fontSize:"13px" , lineHeight:2}}>
                        <li>Call & Trade and RMS auto-squareoff services attract additional charges of ₹50 + GST per order.</li>
                        <li>Digital contract notes will be sent via e-mail.</li>
                        <li>Physical copies of contract notes, if required, will be charged ₹20 per contract note along with courier charges.</li>
                        <li>For NRI accounts (non-PIS), the brokerage charge is 0.5% or ₹100 per executed equity order, whichever is lower.</li>
                        <li>For NRI accounts (PIS), the brokerage charge is 0.5% or ₹200 per executed equity order, whichever is lower.</li>
                        <li>If the account has a debit balance, each order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</li>
                    </ul>
                </div>
                <div className='col-4'>
                    <h3 className='text-center fs-5'><a href="" style={{textDecoration:"none"}}>List of charges</a></h3>
                </div>
            </div>
        </div>
    );
}

export default Brokerage;