import Hero from '../components/Hero'
import HouseDesigns from '../components/HouseDesigns'
import InteriorPromo from '../components/InteriorPromo'
import Features from '../components/Features'
import CatalogueBanner from '../components/CatalogueBanner'
import GallerySlider from '../components/GallerySlider'
import SeoSection from '../components/SeoSection'

export default function Home() {
  return (
    <>
      <Hero />
      <HouseDesigns />
      <InteriorPromo />
      <Features />
      <CatalogueBanner />
      <GallerySlider />
      <SeoSection />
    </>
  )
}
