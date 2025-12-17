import ProductGrid from '../components/ProductGrid'
import HeroGallery from '../components/HeroGallery'
import CategoryCard from '../components/CategoryCard'

async function fetchProducts(){
  const res = await fetch('https://dummyjson.com/products?limit=12')
  const data = await res.json()
  return data.products
}

export default async function Home(){
  const products = await fetchProducts()
  const latest = products.slice(0,3)
  const popular = products.slice(3,6)

  const heroImages = products.slice(0, 3).map((p: any) => (p.images && p.images.length ? p.images[0] : p.thumbnail))

  return (
    <div>
      <HeroGallery images={heroImages} />

      <section className="container py-8">
        <h2 className="text-2xl font-semibold mb-4">Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {Array.from(new Set(products.map((p:any)=>p.category))).slice(0,3).map((cat:any)=>{
            const rep = products.find((p:any)=>p.category === cat)
            return <CategoryCard key={cat} name={cat} image={rep?.thumbnail || rep?.images?.[0]} />
          })}
        </div>
      </section>

      <section className="container py-8">
        <h2 className="text-2xl font-semibold mb-4">Latest Arrivals</h2>
        <ProductGrid products={latest} />
      </section>

      <section className="container py-8">
        <h2 className="text-2xl font-semibold mb-4">Our Products</h2>
        <ProductGrid products={popular} />
      </section>
    </div>
  )
}
