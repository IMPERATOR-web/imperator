import { useState } from 'react'
import SliderArrow from './SliderArrow'
import { img } from '../utils/asset'

const images = [img('gallery1.jpg'), img('gallery2.jpg'), img('gallery3.jpg'), img('house1.jpg'), img('house3.jpg')]

export default function GallerySlider() {
  const [index, setIndex] = useState(1)
  const n = images.length
  const at = (offset) => images[(index + offset + n) % n]

  return (
    <section className="gslider">
      <div className="gslider__side gslider__side--left">
        <img src={at(-1)} alt="" />
      </div>
      <div className="gslider__center">
        <img key={at(0)} src={at(0)} alt="" />
        <SliderArrow dir="prev" onClick={() => setIndex((index - 1 + n) % n)} className="gslider__arrow" />
        <SliderArrow dir="next" onClick={() => setIndex((index + 1) % n)} className="gslider__arrow" />
      </div>
      <div className="gslider__side gslider__side--right">
        <img src={at(1)} alt="" />
      </div>
    </section>
  )
}
