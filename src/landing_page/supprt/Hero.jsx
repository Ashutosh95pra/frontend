import React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import './Hero.css'

function Hero() {
    return (
        <section className='container-fluid ' id='supportHero'>
            <div className='p-3' id='supportWrapper'>
                <h5 className='mt-4'>Support Portal</h5>
                <a href="" className='mt-4'>Track Ticket</a>
            </div>
            <div className='row p-3 mx-5 text-right'>
                <div className='col-6 first ps-5'>
                    <h4 className='fs-5'>Search for an answere or browse help topic to create a ticket</h4>
                    <TextField fullWidth id="outlined-basic" label="Eg. how do I active F&O" variant="outlined" /><br />
                    <a href="">Track account opening</a>
                    <a href="">Track segment activation</a>
                    <a href="">Intraday margins</a>
                    <a href="">Kite user manual</a>
                </div>
                <div className='col-6 first ps-5'>
                    <h4 className='fs-5'>Featured</h4>
                    <ol>
                        <li><a href=""> Current takeovers and Delisting-January 2024</a></li>
                        <li><a href=""> Katest Intraday leverages - MIS & CO</a></li>
                    </ol>
                </div>
            </div>
        </section>
    );
}

export default Hero;