import Link from 'next/link'

export default function ProductCard({ product }: any){
  return (
    <div className="border rounded p-3">
      <Link href={`/product/${product.id}`} className="block">
        <img src={product.thumbnail} alt={product.title} className="w-full h-40 object-cover mb-2" />
        <h4 className="font-medium">{product.title}</h4>
        <p className="text-sm text-gray-600">${product.price}</p>
      </Link>
    </div>
  )
}
