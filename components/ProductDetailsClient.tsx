"use client"

import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { z } from 'zod'

const addToCartSchema = z.object({
  size: z.enum(['S','M','L']),
  quantity: z.number().int().min(1)
})

export default function ProductDetailsClient({ product }: any){
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(1)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  function handleAdd(){
    setError('')
    const parsed = addToCartSchema.safeParse({ size, quantity: qty })
    if(!parsed.success){
      setError('Please select a valid size and quantity (minimum 1).')
      return
    }
    addToCart({ id: product.id, title: product.title, price: product.price, quantity: qty, thumbnail: product.thumbnail })
  }

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="space-y-2">
            <img src={product.thumbnail} alt={product.title} className="w-full h-96 object-cover" />
            <div className="flex gap-2">
              {product.images?.slice(0,4).map((im: string)=> (
                <img key={im} src={im} className="w-20 h-20 object-cover border" />
              ))}
            </div>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          <p className="text-xl text-gray-700 mt-2">${product.price}</p>
          <p className="mt-4 text-gray-600">{product.description}</p>

          <div className="mt-4">
            <label className="block mb-2 font-medium">Size</label>
            <div className="flex gap-2">
              {['S','M','L'].map(s => (
                <button key={s} onClick={() => setSize(s)} className={`px-3 py-2 border ${size===s? 'bg-black text-white' : ''}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <button onClick={handleAdd} className="bg-black text-white px-6 py-2">Add to Cart</button>
            <div className="flex items-center gap-2">
              <label>Qty</label>
              <input type="number" min={1} value={qty} onChange={e=>setQty(Number(e.target.value))} className="w-20 border px-2 py-1" />
            </div>
          </div>

          {error && <p className="text-red-600 mt-3">{error}</p>}
        </div>
      </div>
    </div>
  )
}
