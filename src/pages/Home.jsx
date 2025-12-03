import React from 'react'
import HeroSection from '../components/heroSection/HeroSection'
import FounderSection from '../components/founderSection/FounderSection'
import Features from '../components/features/Features'
import CourseSection from '../components/CourseSection/CourseSection'
import WaitlistSection from '../components/WaitlistSection/WaitlistSection'
import BlogSection from '../components/BlogSection/BlogSection'
import FaqSection from '../components/FaqSection/FaqSection'
import Footer from '../components/footer/Footer'
import Navbar from '../components/navbar/Navbar'

const Home = () => {
  return (
    <>
      <Navbar/>
    <HeroSection/>
    <FounderSection/>
    <Features/>
   <CourseSection/>
   <WaitlistSection/>
   <BlogSection/>
   <FaqSection/>
   <Footer/>
    </>
  )
}

export default Home