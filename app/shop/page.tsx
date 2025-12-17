"use client"
import { useEffect, useState } from 'react'
import ProductGrid from '../../components/ProductGrid'
import Filters from '../../components/Filters'

export default function ShopPage(){
  const [products, setProducts] = useState<any[]>([])
  const [filtered, setFiltered] = useState<any[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [activeCat, setActiveCat] = useState<string | null>(null)
  const [sort, setSort] = useState('Most Popular')

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=100')
      .then(r => r.json())
      .then(d => {
        setProducts(d.products)
        setFiltered(d.products)
        setCategories(Array.from(new Set(d.products.map((p: any) => p.category))).slice(0,6))
      })
  }, [])

  useEffect(() => {
    let list = products.slice()
    if(activeCat) list = list.filter(p => p.category === activeCat)
    if(sort === 'Price - Low to High') list.sort((a,b)=>a.price-b.price)
    if(sort === 'Price - High to Low') list.sort((a,b)=>b.price-a.price)
    // Most Popular: keep as is
    setFiltered(list)
  }, [products, activeCat, sort])

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1">
          <Filters categories={categories} onChange={(c:string|null)=>setActiveCat(c)} />
        </aside>
        <section className="md:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Shop</h1>
            <div>
              <label className="mr-2">Sort:</label>
              <select value={sort} onChange={e=>setSort(e.target.value)} className="border px-2 py-1">
                <option>Most Popular</option>
                <option>Price - Low to High</option>
                <option>Price - High to Low</option>
              </select>
            </div>
          </div>

          <ProductGrid products={filtered} />
        </section>
      </div>
    </div>
  )
}
