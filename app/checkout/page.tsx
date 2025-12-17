"use client"
import { useState } from 'react'
import { z } from 'zod'

const checkoutSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  address: z.string().min(1),
  city: z.string().min(1),
  country: z.string().min(1),
  zipcode: z.string().min(1),
  shipping: z.enum(['USPS','UPS']),
  cardNumber: z.string().min(12),
  cardName: z.string().min(1),
  cardExpiry: z.string().min(3),
  cardCvc: z.string().min(3)
})

export default function CheckoutPage(){
  const [form, setForm] = useState({ firstName:'', lastName:'', address:'', city:'', country:'', zipcode:'', shipping:'USPS', cardNumber:'', cardName:'', cardExpiry:'', cardCvc:'' })
  const [msg, setMsg] = useState('')

  function handleChange(e: any){
    setForm({...form, [e.target.name]: e.target.value})
  }

  function submit(e: React.FormEvent){
    e.preventDefault()
    const res = checkoutSchema.safeParse(form)
    if(!res.success){
      setMsg('Please fill out all fields correctly')
      return
    }
    setMsg('Payment processed (dummy). Thank you!')
  }

  return (
    <div className="container py-8">
      <h1 className="text-2xl font-semibold mb-4">Checkout</h1>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-2">Shipping</h3>
          <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} className="w-full border px-3 py-2 mb-2" />
          <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} className="w-full border px-3 py-2 mb-2" />
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} className="w-full border px-3 py-2 mb-2" />
          <input name="city" placeholder="City" value={form.city} onChange={handleChange} className="w-full border px-3 py-2 mb-2" />
          <input name="country" placeholder="Country" value={form.country} onChange={handleChange} className="w-full border px-3 py-2 mb-2" />
          <input name="zipcode" placeholder="Zipcode" value={form.zipcode} onChange={handleChange} className="w-full border px-3 py-2 mb-2" />

          <div className="mt-4">
            <label className="block font-medium mb-2">Shipping method</label>
            <label className="mr-4"><input type="radio" name="shipping" value="USPS" checked={form.shipping==='USPS'} onChange={handleChange} /> USPS</label>
            <label><input type="radio" name="shipping" value="UPS" checked={form.shipping==='UPS'} onChange={handleChange} /> UPS</label>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Payment</h3>
          <input name="cardNumber" placeholder="Card number" value={form.cardNumber} onChange={handleChange} className="w-full border px-3 py-2 mb-2" />
          <input name="cardName" placeholder="Name on card" value={form.cardName} onChange={handleChange} className="w-full border px-3 py-2 mb-2" />
          <div className="flex gap-2">
            <input name="cardExpiry" placeholder="MM/YY" value={form.cardExpiry} onChange={handleChange} className="w-1/2 border px-3 py-2 mb-2" />
            <input name="cardCvc" placeholder="CVC" value={form.cardCvc} onChange={handleChange} className="w-1/2 border px-3 py-2 mb-2" />
          </div>

          <div className="mt-4">
            <button className="bg-black text-white px-6 py-2">Pay</button>
            {msg && <p className="mt-2">{msg}</p>}
          </div>
        </div>
      </form>
    </div>
  )
}
