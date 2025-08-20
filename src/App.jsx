import './App.css'
import CustomerTestimonials from './components/CustomerTestimonials'
import FeaturedCategories from './components/FeaturedCategories'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import AppNavbar from './components/Navbar'
import NewArrivals from './components/NewArrivals'
import TopSellingBooks from './components/TopSellingBooks'

function App() {
  return (
    <>
      <AppNavbar/>
      <HeroSection/>
      <FeaturedCategories/>
      <TopSellingBooks/>
      <NewArrivals/>
      <CustomerTestimonials/>
      <Footer/>
    </>
  )
}

export default App
