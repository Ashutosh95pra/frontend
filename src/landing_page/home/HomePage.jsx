import React from 'react';
import Navbar from '../Navbar.jsx'
import Hero from './Hero.jsx'
import Stats from './Stats.jsx'
import Pricing from './Pricing.jsx'
import Education from './Education.jsx'
import OpenAccount from '../OpenAccount.jsx'
import Footer from '../Footer.jsx'
import Award from './Award.jsx'

function HomePage() {
    return (
        <>
        <Navbar/>
        <Hero/>
        <Award/>
        <Stats/>
        <Pricing/>
        <Education/>
        <OpenAccount/>
        <Footer/>
        </>
    );
}

export default HomePage;