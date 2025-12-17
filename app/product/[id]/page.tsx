"use client"

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import ProductDetailsClient from '../../../components/ProductDetailsClient'

export default function ProductPageClient(){
  const params = useParams()
  const id = params?.id as string | undefined
  const [product, setProduct] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if(!id) return
    setLoading(true)
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => {
        if(!res.ok) throw new Error('not found')
        return res.json()
      })
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(()=> setLoading(false))
  }, [id])

  if(loading) return <div className="container py-8">Loading...</div>
  if(!product) return <div className="container py-8">Product not found</div>

  return <ProductDetailsClient product={product} />
}
