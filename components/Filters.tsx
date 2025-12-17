"use client"
import { useState } from 'react'

export default function Filters({ categories, onChange }: any){
  const [selected, setSelected] = useState<string | null>(null)

  function toggle(cat: string){
    const next = selected === cat ? null : cat
    setSelected(next)
    onChange(next)
  }

  return (
    <div className="border p-4">
      <h4 className="font-semibold mb-2">Categories</h4>
      <ul className="space-y-2">
        {categories.map((c: string) => (
          <li key={c}>
            <button onClick={() => toggle(c)} className={`text-left w-full ${selected===c ? 'font-semibold' : ''}`}>{c}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
