import React from 'react'
import Banner from '../components/Home/Banner';
import CallToAction from '../components/Home/callToAction';
import Features from '../components/Home/Features';
import Hero from '../components/Home/Hero';


function Home() {
  return (
    <div>
        <Banner/>
        <Hero/>
        <Features/>
        <CallToAction/>

    </div>
  )
}

export default Home