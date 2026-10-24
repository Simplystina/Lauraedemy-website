import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Programs from './pages/Programs'
import Summer from './pages/Summer'
import HowItWorks from './pages/HowItWorks'
import WhyUs from './pages/WhyUs'
import ForParents from './pages/ForParents'
import Consultation from './pages/Consultation'
import Tutors from './pages/Tutors'
import Testimonials from './pages/Testimonials'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'
import GroupClasses from './pages/GroupClasses'
import ScrollToTop from './components/ScrollToTop'
import WhatsAppFAB from './components/WhatsAppFAB'
import { LanguageProvider } from './context/LanguageContext'

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/group-classes" element={<GroupClasses />} />
            <Route path="/summer" element={<Summer />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/why-us" element={<WhyUs />} />
            <Route path="/for-parents" element={<ForParents />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/tutors" element={<Tutors />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <WhatsAppFAB />
        <Footer />
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
