"use client"
import Link from 'next/link'

export default function CategoryCard({ name, image }: { name: string; image?: string }){
  return (
    <div className="border rounded overflow-hidden">
      <div className="w-full h-40 bg-gray-200">
        <img src={image || 'https://via.placeholder.com/600x400?text=Category'} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 text-center font-medium">{name}</div>
    </div>
  )
}
