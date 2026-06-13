import React from 'react';
import './Footer.css'

function Footer() {
    return (
        <footer className='footer'>
        <div className='container mt-5'>
            <div className='row p-5'>
                <div className='col-3 me-3'>
                    <img src="media/images/logo.svg" alt="company logo" style={{width:"70%"}} />
                    <p className='fs-s'>© 2010 - 2026, Zerodha Broking Ltd.
                        All rights reserved.</p>
                        <div className='d-flex gap-4 fs-5'>
                            <i class="fa fa-twitter-square" aria-hidden="true"></i>
                            <i class="fa fa-facebook-official" aria-hidden="true"></i>
                            <i class="fa fa-instagram" aria-hidden="true"></i>
                            <a href='https://www.linkedin.com/in/ashutosh-prajapati-467074298' target="_blank" rel="noopener noreferrer"><i class="fa fa-linkedin" aria-hidden="true"></i></a>
                        </div>
                        <hr style={{opacity:0.1}}/>
                        <div className='d-flex gap-4 fs-5'>
                            <i class="fa fa-youtube-play" aria-hidden="true"></i>
                            <i class="fa fa-whatsapp" aria-hidden="true"></i>
                            <i class="fa fa-telegram" aria-hidden="true"></i>
                        </div>
                </div>
                <div className='col footerAncher me-3 '>
                    <h1 className='fs-5'>Account</h1><br />
                    <a href='#'>Open demat account</a><br />
                    <a href='#'>Minor demat account</a><br />
                    <a href='#'>NRI demat account</a><br />
                    <a href='#'>HUF demat account</a><br />
                    <a href='#'>Commodity</a><br />
                    <a href='#'>Dematerialisation</a><br />
                    <a href='#'>Fund transfer</a><br />
                    <a href='#'>MTF</a><br />
                </div>
                <div className='col footerAncher'>
                    <h1 className='fs-5'>Support</h1><br />
                    <a href='#'>Contact us</a><br />
                    <a href='#'>Support portal</a><br />
                    <a href='#'>How to file a complaint?</a><br />
                    <a href='#'>Status of your complaints</a><br />
                    <a href='#'>Bulletin</a><br />
                    <a href='#'>Circular</a><br />
                    <a href='#'>Z-Connect blog</a><br />
                    <a href='#'>Downloads</a><br />
                </div>
                <div className='col footerAncher'>
                    <h1 className='fs-5'>Company</h1><br />
                    <a href='#'>About</a><br />
                    <a href='#'>Philosophy</a><br />
                    <a href='#'>Press & media</a><br />
                    <a href='#'>Careers</a><br />
                    <a href='#'>Zerodha Cares (CSR)</a><br />
                    <a href='#'>Zerodha.tech</a><br />
                    <a href='#'>Open source</a><br />
                    <a href='#'>Referral program</a><br />
                </div>
                <div className='col footerAncher'>
                    <h1 className='fs-5'>Quick links</h1><br />
                    <a href='#'>Upcoming IPOs</a><br />
                    <a href='#'>Brokerage charges</a><br />
                    <a href='#'>Market holidays</a><br />
                    <a href='#'>Economic calendar</a><br />
                    <a href='#'>Calculators</a><br />
                    <a href='#'>Markets</a><br />
                    <a href='#'>Sectors</a><br />
                    <a href='#'>Gift Nifty</a><br />
                </div>
            </div>
            <div className='footerPara'>
            <p >Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

            <p>Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details             for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits:             Effective Communication, Speedy redressal of the grievances</p>

            <a href='#' style={{textDecoration:"none"}}>Smart Online Dispute Resolution | Grievances Redressal Mechanism</a>

            <p>Investments in securities market are subject to market risks; read all the related             documents carefully before investing.</p>

            <p>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>

            <p>India's largest broker based on networth as per NSE. NSE broker factsheet</p>

            <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>

            <p>*Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.</p>

<p>Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. These are offered through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum,</p>
</div>
        </div>
        </footer>
    );
}

export default Footer;