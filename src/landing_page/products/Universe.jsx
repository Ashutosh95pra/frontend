import React from 'react';

function Universe() {
    return (
        <div className='container mt-5'>
            <div className='row text-muted text-center mb-5 p-5'>
                <h5>Want to know more about our technology stack? Check out the <a href="#" style={{textDecoration:"none"}}>Zerodha.tech</a> blog.</h5>
            </div>
            <div className='row text-center text-muted mb-4'>
                <h4 className='p-3'>The Zerodha Universe</h4>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
            </div>
            <div className='row p-5' style={{fontSize:"13px"}}>
                <div className='col-3 p-2'>
                    <div className='mb-5'>
                    <a  href="#">
                        <img src="media/images/zerodhaFundhouse.png" alt="zerodha_fund" style={{width:"60%"}}/>
                    </a>
                    <p className='mt-3'>Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
                    </div>
                    <div className='mt-2'>
                    <a  href="#">
                        <img src="media/images/streakLogo.png" alt="zerodha_fund" style={{width:"60%"}}/>
                    </a>
                    <p className='mt-3'>Systematic trading platform
                        that allows you to create and backtest
                        strategies without coding.</p>
                    </div>
                </div>
                <div className='col-1'></div>
                <div className='col-3'>
                    <div className='mb-5'>
                    <a  href="#">
                        <img src="media/images/sensibullLogo.svg" alt="zerodha_fund" style={{width:"80%"}}/>
                    </a>
                    <p className='mt-3'>Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more.
</p>
                    </div>
                    <div className='mt-2'>
                    <a  href="#">
                        <img src="media/images/smallcaseLogo.png" alt="zerodha_fund" style={{width:"80%"}}/>
                    </a>
                    <p className='mt-3'>Thematic investing platform
that helps you invest in diversified
baskets of stocks on ETFs.</p>
                    </div>
                </div>
                 <div className='col-1'></div>
                <div className='col-3'>
                    <div className='mb-5'>
                    <a  href="#">
                        <img src="media/images/tijori.svg" alt="zerodha_fund" style={{width:"60%"}}/>
                    </a>
                    <p className='mt-3'>Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.

</p>
                    </div>
                    <div className='mt-2'>
                    <a  href="#">
                        <img src="media/images/dittoLogo.png" alt="zerodha_fund" style={{width:"50%"}}/>
                    </a>
                    <p className='mt-3'>Personalized advice on life
and health insurance. No spam
and no mis-selling.
Sign up for free</p>
                    </div>
                </div>
            </div>
            <button className='btn btn-primary fs-5 mb-5' style={{width:"18%" , margin:"0 auto" , display:"block"}}>Sign up for free</button>
        </div>
    );
}

export default Universe;