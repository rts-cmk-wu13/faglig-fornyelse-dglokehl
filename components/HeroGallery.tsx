"use client"
import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function HeroGallery({ images = [] }: { images: string[] }){
  const [index, setIndex] = useState(0)
  if(!images || images.length === 0) return null

  function prev(){ setIndex(i => (i - 1 + images.length) % images.length) }
  function next(){ setIndex(i => (i + 1) % images.length) }

  return (
    <section className="container py-8">
      <div className="relative w-full h-64 md:h-96 overflow-hidden rounded">
        <img src={images[index]} alt={`Hero ${index+1}`} className="w-full h-full object-cover" />

        <button onClick={prev} aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow">
          <FiChevronLeft size={20} />
        </button>

        <button onClick={next} aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow">
          <FiChevronRight size={20} />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} className={`w-2 h-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/50'}`} aria-label={`Go to slide ${i+1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
