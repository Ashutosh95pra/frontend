import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return (
        <div className='container p-5 text-center mb-5'>
            <div className='row'>
                <img src="media/images/homeHero.png" alt="Home hero" className='mb-5'/>
                <h1>Invest in everything</h1>
                <p>Online platform to invest in stocks, derivatives, mutual funds, and more</p>
                <Link to={"/signup"}>
                <button className='btn btn-primary fs-5 mb-5' style={{width:"18%" , margin:"0 auto"}}>
                    Signup now 
                    </button>
                    </Link>
            </div>
        </div>
    );
}

export default Hero;