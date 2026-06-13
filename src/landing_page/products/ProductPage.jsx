import React from 'react';
import Hero from './Hero.jsx';
import LeftSection from './LeftSection.jsx';
import RightSection from './RightSection.jsx';
import Universe from './Universe.jsx';

function ProductPage() {
    return (
        <>
        <Hero/>
        <LeftSection
        imgUrl="media/images/kite.png"
        heading="Kite"
        paragraph="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo=""
        learnMore=""
        playStore="media\images\googlePlayBadge.svg"
        appStore="media\images\appstoreBadge.svg"
        />
        <RightSection
        imgUrl="media/images/console.png"
        heading="Console"
        paragraph="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore=""
        />
        <LeftSection
        imgUrl="media/images/coin.png"
        heading="Coin"
        paragraph="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo="#"
        learnMore="#"
        playStore="media\images\googlePlayBadge.svg"
        appStore="media\images\appstoreBadge.svg"
        />
        <RightSection
         imgUrl="media/images/kiteconnect.png"
        heading="Kite Connect API"
        paragraph="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore="#"
        />
        <LeftSection
        imgUrl="media/images/varsity.png"
        heading="Varsity mobile"
        paragraph="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        tryDemo="#"
        learnMore="#"
        playStore="media\images\googlePlayBadge.svg"
        appStore="media\images\appstoreBadge.svg"
        />
        <Universe/>
        </>
    );
}

export default ProductPage;