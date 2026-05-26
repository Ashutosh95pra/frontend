import React from 'react';

function Hero() {
    return (
        <div className='container mt-5 text-center p-3 text-muted mb-5'>
            <div className='row mt-5'>
                <h3>Zerodha Products</h3>
                <h5>Sleek, modern, and intuitive trading platforms</h5>
                <p>Check out our <a href="https://zerodha.com/investments" style={{textDecoration:"none"}}>investment offerings <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a> </p>
            </div>
        </div>
    );
}

export default Hero;