import React from 'react';
import './CreateTicket.css'

function CreateTicket() {
    return (
        <div className='container mt-5'>
            <h1 className='mt-3 mb-3 fs-4'>To create a ticket, select a relevant topic</h1>
            <div className='row mt-4 p-3'>
                <div className='col ancher'>
                    <p><i class="fa fa-plus-circle" aria-hidden="true"></i> &nbsp;Account Opening</p>
                    <ul>
                        <li><a href="">Resident individual</a></li>
                        <li><a href=''>Minor </a></li>
                        <li><a href=''>Non Resident Indian (NRI) </a></li>
                        <li><a href=''>Company, Partnership, HUF and LLP </a></li>
                        <li><a href=''>Glossary </a></li>
                    </ul>
                </div>
                <div className='col ancher'>
                    <p><i class="fa fa-users" aria-hidden="true"></i> &nbsp;Your Zerodha Account</p>
                    <ul>
                        <li><a href=''>Your Profile </a></li>
                        <li><a href=''>Account modification </a></li>
                        <li><a href=''>Client Master Report (CMR) and Depository Participant (DP) </a></li>
                        <li><a href=''>Nomination </a></li>
                        <li><a href=''>Transfer and conversion of securities </a></li>
                    </ul>
                </div>
                <div className='col ancher'>
                    <p><i class="fa fa-bar-chart" aria-hidden="true"></i> &nbsp;Kite</p>
                    <ul>
                        <li><a href=''>IPO </a></li>
                        <li><a href=''>Trading FAQs </a></li>
                        <li><a href=''>Margin Trading Facility (MTF) and Margins </a></li>
                        <li><a href=''>Charts and orders </a></li>
                        <li><a href=''>Alerts and Nudges </a></li>
                        <li><a href=''>General </a></li>
                    </ul>
                </div>
            </div>
            <div className='row mt-4 p-3'>
                <div className='col ancher'>
                    <p><i class="fa fa-inr" aria-hidden="true"></i> &nbsp;Funds</p>
                    <ul>
                        <li><a href="">Add money</a></li>
                        <li><a href=''>Withdraw money</a></li>
                        <li><a href=''>Add bank accounts </a></li>
                        <li><a href=''>eMandates </a></li>
                    </ul>
                </div>
                <div className='col ancher'>
                    <p><i class="fa fa-circle-o-notch" aria-hidden="true"></i> &nbsp;Console</p>
                    <ul>
                        <li><a href=''>Portfolio </a></li>
                        <li><a href=''>Corporate actions </a></li>
                        <li><a href=''>Funds statement </a></li>
                        <li><a href=''>Reports </a></li>
                        <li><a href=''>Profile </a></li>
                        <li><a href=''>Segments </a></li>
                    </ul>
                </div>
                <div className='col ancher'>
                    <p><i class="fa fa-circle-thin" aria-hidden="true"></i> &nbsp;Coin</p>
                    <ul>
                        <li><a href=''>Mutual funds </a></li>
                        <li><a href=''>National Pension Scheme (NPS) </a></li>
                        <li><a href=''>Fixed Deposit (FD) </a></li>
                        <li><a href=''>Features on Coin </a></li>
                        <li><a href=''>Payments and Orders </a></li>
                        <li><a href=''>General </a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;