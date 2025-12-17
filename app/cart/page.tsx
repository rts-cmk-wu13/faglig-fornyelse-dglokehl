"use client"
import { useCart } from '../../context/CartContext'
import Link from 'next/link'
import { z } from 'zod'

export default function CartPage(){
  const { cart, updateQuantity, clear } = useCart()
  const total = cart.reduce((s:any,i:any)=>s + i.price * i.quantity, 0)

  const qtySchema = z.number().int().min(1)

  function handleQtyChange(id: number, value: any){
    const num = Number(value)
    const parsed = qtySchema.safeParse(num)
    if(!parsed.success){
      // invalid - set to 1
      updateQuantity(id, 1)
      return
    }
    updateQuantity(id, num)
  }

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-semibold mb-4">Your cart</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          {cart.length === 0 && <p>Your cart is empty.</p>}
          {cart.map((item:any) => (
            <div key={item.id} className="flex items-center gap-4 border-b py-4">
              <img src={item.thumbnail} className="w-24 h-24 object-cover" />
              <div className="flex-1">
                <div className="font-medium">{item.title}</div>
                <div className="text-sm text-gray-600">${item.price}</div>
              </div>
              <div>
                <input type="number" min={1} value={item.quantity} onChange={e=> handleQtyChange(item.id, e.target.value)} className="w-20 border px-2 py-1" />
              </div>
            </div>
          ))}
        </div>

        <aside className="border p-4">
          <h3 className="font-semibold">Order summary</h3>
          <div className="flex justify-between mt-2">
            <span>Items</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link href="/checkout" className="block mt-4 bg-black text-white text-center py-2">Continue to checkout</Link>
          <button onClick={clear} className="mt-2 text-sm text-gray-600">Clear cart</button>
        </aside>
      </div>
    </div>
  )
}
