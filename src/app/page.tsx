import React from 'react'
import Navber from '../componentes/Navber'
import Hero from '../componentes/Hero'
import Trustedbyleaders from '../componentes/Trustedbyleaders'
import Services from '../componentes/Services'
import Pricing from '../componentes/Pricing'
import Tools from '../componentes/Tools'
import GettingStarted from '../componentes/GettingStarted'
import WhyChooseUs from '../componentes/WhyChooseUs'
import ClientReviews from '../componentes/ClientReviews'
import FAQSection from '../componentes/FAQSection'
import ContactSection from '../componentes/ContactSection'
import Footer from '../componentes/Footer'
function page() {
  return (
    <div className=''>
      <Navber />
      <Hero />
      <Trustedbyleaders />
      <Services />
      <Pricing />
      <Tools />
      <GettingStarted />
      <WhyChooseUs />
      <ClientReviews />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
export default page 