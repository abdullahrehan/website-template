import React from 'react'
import Hero from '@/components/landingPage/Hero'
import Header from '@/components/landingPage/Header'
import Services from '@/components/landingPage/Services'
import FeatureOne from '@/components/landingPage/FeatureOne'
import FeatureTwo from '@/components/landingPage/FeatureTwo'
import Pricing from '@/components/landingPage/Pricing'
import Testimonials from '@/components/landingPage/Testimonials'
// import Page from '@/app/page'
import Footer from '@/components/landingPage/Footer'

function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Hero/>
      <Services />
      <FeatureOne/>
      <FeatureTwo/>
      <Pricing />
      <Testimonials />
      <Footer />
      {/* <Page/> */}
    </div>
  )
}

export default LandingPage