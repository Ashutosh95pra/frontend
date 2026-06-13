import React from 'react';

function LeftSection({
    imgUrl,
    heading,
    paragraph,
    tryDemo,
    learnMore,
    appStore,
    playStore
}) {
    return (
        <div className='container mt-5 border-top'>
            <div className='row mt-5 p-4'>
                <div className='col-8'>
                    <img src={imgUrl} alt="Product_lite" style={{width:"80%"}}/>
                </div>
                {/* <div className='col-2'></div> */}
                <div className='col-4 mt-5' style={{lineHeight:2}}>
                    <h2 className='  mb-4'>{heading}</h2>
                    <p >{paragraph}</p>
                    <a href={tryDemo} style={{textDecoration:"none"}}>Try demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <a className='ms-5' href={learnMore} style={{textDecoration:"none"}}>Learn more <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <img className='mt-3 ' src={playStore} alt="playbutton" />
                    <img className='mt-3 ms-5' src={appStore} alt="appstore" />
                </div>
            </div>
        </div>
    );
}

export default LeftSection;