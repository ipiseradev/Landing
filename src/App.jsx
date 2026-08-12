import Header from './sections/Header'
import Hero from './sections/Hero'
import WhatYouGet from './sections/WhatYouGet'
import Includes from './sections/Includes'
import Benefits from './sections/Benefits'
import Audience from './sections/Audience'
import Format from './sections/Format'
import BuySection from './sections/BuySection'
import Faq from './sections/Faq'
import FinalCta from './sections/FinalCta'
import Disclaimer from './sections/Disclaimer'
import Footer from './sections/Footer'
import StickyMobileCta from './sections/StickyMobileCta'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhatYouGet />
        <Includes />
        <Benefits />
        <Audience />
        <Format />
        <BuySection />
        <Faq />
        <FinalCta />
        <Disclaimer />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  )
}
