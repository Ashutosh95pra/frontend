import React from 'react';

function RightSection({
    imgUrl,
    heading,
    paragraph,
    learnMore,
}) {
    return (
        <div className='container mt-5'>
            <div className='row mt-5 p-4'>
                <div className='col-4 mt-5' style={{lineHeight:2}}>
                    <h2 className='mb-3'>{heading}</h2>
                    <p >{paragraph}</p>
                    <a href={learnMore} style={{textDecoration:"none"}}>Learn more <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className='col-8 '>
                    <img src={imgUrl} alt="console" style={{width:"100%"}}/>
                </div>
            </div>
        </div>
    );
}

export default RightSection;